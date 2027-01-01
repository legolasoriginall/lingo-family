import { test, describe, beforeEach, afterEach } from "node:test";
import assert from "node:assert/strict";

import { GET, PUT, __resetSyncStore, isMissingTableError } from "../src/app/api/sync/route";

const SNAP = { app: "lingo-family", v: 2, at: "2027-01-01T00:00:00.000Z", store: { "lf_core_known": "[\"apple\"]" } };

function put(uid: string, token: string, snap: unknown = SNAP) {
  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return new Request(`http://localhost/api/sync?uid=${uid}`, {
    method: "PUT",
    headers,
    body: JSON.stringify(snap),
  });
}

function get(uid: string, token = "") {
  const headers: Record<string, string> = {};
  if (token) headers["Authorization"] = `Bearer ${token}`;
  return new Request(`http://localhost/api/sync?uid=${uid}`, { headers });
}

describe("sync api (in-memory)", () => {
  beforeEach(() => {
    __resetSyncStore();
    delete process.env.SYNC_TOKEN;
  });
  afterEach(() => {
    delete process.env.SYNC_TOKEN;
  });

  test("GET empty returns snapshot null with a token", async () => {
    const res = await GET(get("u1", "tok-1"));
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.snapshot, null);
  });

  test("anonymous requests are rejected: GET and PUT without a token return 401", async () => {
    const getRes = await GET(get("u1"));
    assert.equal(getRes.status, 401);
    const putRes = await PUT(put("u1", ""));
    assert.equal(putRes.status, 401);
    // Nothing was stored by the anonymous PUT.
    const after = await GET(get("u1", "tok-1"));
    assert.equal((await after.json()).snapshot, null);
  });

  test("PUT success stores snapshot and GET returns it", async () => {
    const res = await PUT(put("u1", "tok-1"));
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });

    const getRes = await GET(get("u1", "tok-1"));
    const body = await getRes.json();
    assert.deepEqual(body.snapshot, SNAP);
  });

  test("uid separation: different uids do not see each other's data", async () => {
    const snapA = { ...SNAP, at: "2027-01-01T00:00:00.000Z", store: { lf_core_known: "[\"apple\"]" } };
    await PUT(put("A", "tok-a", snapA));

    const resB = await GET(get("B", "tok-b"));
    assert.equal((await resB.json()).snapshot, null);

    const snapB = { ...SNAP, at: "2027-01-01T00:00:01.000Z", store: { lf_core_known: "[\"banana\"]" } };
    await PUT(put("B", "tok-b", snapB));

    const resA = await GET(get("A", "tok-a"));
    assert.deepEqual((await resA.json()).snapshot, snapA);
  });

  test("bucket token: first PUT claims the bucket; other tokens cannot read or overwrite", async () => {
    await PUT(put("t", "secret"));

    const resNo = await GET(get("t"));
    assert.equal(resNo.status, 401);
    const resWrong = await GET(get("t", "wrong"));
    assert.equal(resWrong.status, 401);
    const resOk = await GET(get("t", "secret"));
    assert.equal(resOk.status, 200);

    const putWrong = await PUT(put("t", "wrong", { ...SNAP, at: "2027-01-02T00:00:00.000Z" }));
    assert.equal(putWrong.status, 401);
    const putOk = await PUT(put("t", "secret", { ...SNAP, at: "2027-01-03T00:00:00.000Z" }));
    assert.equal(putOk.status, 200);
    const after = await GET(get("t", "secret"));
    assert.equal((await after.json()).snapshot.at, "2027-01-03T00:00:00.000Z");
  });

  test("PUT merges progress from concurrent snapshots instead of overwriting", async () => {
    await PUT(put("m1", "tok", {
      app: "lingo-family", v: 2, at: "2027-01-01T00:00:00.000Z",
      store: {
        lf_core_known: JSON.stringify(["apple"]),
        lf_done: JSON.stringify({ "101": { score: 2, total: 5 } }),
        lf_theme: "dark",
      },
    }));
    await PUT(put("m1", "tok", {
      app: "lingo-family", v: 2, at: "2027-01-01T00:00:01.000Z",
      store: {
        lf_core_known: JSON.stringify(["banana"]),
        lf_done: JSON.stringify({ "101": { score: 4, total: 5 } }),
      },
    }));
    const body = await (await GET(get("m1", "tok"))).json();
    assert.deepEqual(JSON.parse(body.snapshot.store.lf_core_known).sort(), ["apple", "banana"]);
    assert.equal(JSON.parse(body.snapshot.store.lf_done)["101"].score, 4);
    assert.equal(body.snapshot.store.lf_theme, undefined); // settings follow the incoming snapshot
  });

  test("shared SYNC_TOKEN: only the server token is accepted", async () => {
    process.env.SYNC_TOKEN = "server-secret";

    const noTok = await GET(get("s1"));
    assert.equal(noTok.status, 401);
    const wrong = await GET(get("s1", "other"));
    assert.equal(wrong.status, 401);
    const putWrong = await PUT(put("s1", "other"));
    assert.equal(putWrong.status, 401);

    const putOk = await PUT(put("s1", "server-secret"));
    assert.equal(putOk.status, 200);
    const getOk = await GET(get("s1", "server-secret"));
    assert.equal(getOk.status, 200);
    assert.deepEqual((await getOk.json()).snapshot, SNAP);

    // Any bucket works with the shared token, even one previously claimed.
    const putOther = await PUT(put("s2", "server-secret"));
    assert.equal(putOther.status, 200);
  });

  test("token in the query string is not accepted", async () => {
    await PUT(put("q1", "secret"));
    const res = await GET(new Request("http://localhost/api/sync?uid=q1&token=secret"));
    assert.equal(res.status, 401);
  });

  test("shared SYNC_TOKEN also opens a bucket claimed with another token", async () => {
    await PUT(put("old", "old-token"));
    process.env.SYNC_TOKEN = "server-secret";
    const res = await GET(get("old", "server-secret"));
    assert.equal(res.status, 200);
    const resPut = await PUT(put("old", "server-secret", { ...SNAP, at: "2027-02-01T00:00:00.000Z" }));
    assert.equal(resPut.status, 200);
  });

  test("missing table guard: detects undefined_table (42P01) and falls back", () => {
    assert.equal(isMissingTableError({ code: "42P01", message: "relation \"sync_snapshots\" does not exist" }), true);
    assert.equal(isMissingTableError(new Error('relation "sync_snapshots" does not exist')), true);
    assert.equal(isMissingTableError({ code: "23505", message: "duplicate key" }), false);
    assert.equal(isMissingTableError(null), false);
  });
});
