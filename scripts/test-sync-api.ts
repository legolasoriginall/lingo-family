import { test, describe, beforeEach } from "node:test";
import assert from "node:assert/strict";

import { GET, PUT, __resetSyncStore, isMissingTableError } from "../src/app/api/sync/route";

describe("sync api (in-memory)", () => {
  beforeEach(() => __resetSyncStore());

  test("GET empty returns snapshot null", async () => {
    const req = new Request("http://localhost/api/sync?uid=u1");
    const res = await GET(req);
    assert.equal(res.status, 200);
    const body = await res.json();
    assert.equal(body.snapshot, null);
  });

  test("PUT success stores snapshot", async () => {
    const snap = { app: "lingo-family", v: 2, at: "2027-01-01T00:00:00.000Z", store: { "lf_core_known": "[\"apple\"]" } };
    const req = new Request("http://localhost/api/sync?uid=u1", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(snap),
    });
    const res = await PUT(req);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { ok: true });

    const getReq = new Request("http://localhost/api/sync?uid=u1");
    const getRes = await GET(getReq);
    const body = await getRes.json();
    assert.deepEqual(body.snapshot, snap);
  });

  test("uid separation: different uids do not see each other's data", async () => {
    const snapA = { app: "lingo-family", v: 2, at: "2027-01-01T00:00:00.000Z", store: { "lf_core_known": "[\"apple\"]" } };
    await PUT(new Request("http://localhost/api/sync?uid=A", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(snapA) }));

    const resB = await GET(new Request("http://localhost/api/sync?uid=B"));
    assert.equal((await resB.json()).snapshot, null);

    const snapB = { app: "lingo-family", v: 2, at: "2027-01-01T00:00:01.000Z", store: { "lf_core_known": "[\"banana\"]" } };
    await PUT(new Request("http://localhost/api/sync?uid=B", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(snapB) }));

    const resA = await GET(new Request("http://localhost/api/sync?uid=A"));
    assert.deepEqual((await resA.json()).snapshot, snapA);
  });

  test("token auth: wrong token returns 401", async () => {
    const snap = { app: "lingo-family", v: 2, at: "2027-01-01T00:00:00.000Z", store: {} };
    await PUT(new Request("http://localhost/api/sync?uid=t", { method: "PUT", headers: { "Content-Type": "application/json", "Authorization": "Bearer secret" }, body: JSON.stringify(snap) }));

    const resNo = await GET(new Request("http://localhost/api/sync?uid=t"));
    assert.equal(resNo.status, 401);
    const resWrong = await GET(new Request("http://localhost/api/sync?uid=t", { headers: { "Authorization": "Bearer wrong" } }));
    assert.equal(resWrong.status, 401);
    const resOk = await GET(new Request("http://localhost/api/sync?uid=t", { headers: { "Authorization": "Bearer secret" } }));
    assert.equal(resOk.status, 200);
  });

  test("missing table guard: detects undefined_table (42P01) and falls back", () => {
    assert.equal(isMissingTableError({ code: "42P01", message: "relation \"sync_snapshots\" does not exist" }), true);
    assert.equal(isMissingTableError(new Error('relation "sync_snapshots" does not exist')), true);
    assert.equal(isMissingTableError({ code: "23505", message: "duplicate key" }), false);
    assert.equal(isMissingTableError(null), false);
  });
});