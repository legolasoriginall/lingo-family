/* tslint:disable */
/* eslint-disable */

/**
 * Levenshtein distance.
 */
export function wf_lev(a: string, b: string): number;

/**
 * Next review timestamp in ms for a Leitner box.
 */
export function wf_next(box_idx: number, now_ms: number): number;

/**
 * Normalized English text.
 */
export function wf_norm(s: string): string;

/**
 * Deterministic pick of indices.
 */
export function wf_pick(len: number, n: number, seed: string): Uint32Array;

/**
 * 0–100 pronunciation score.
 */
export function wf_score(target: string, heard: string): number;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly wf_lev: (a: number, b: number, c: number, d: number) => number;
    readonly wf_next: (a: number, b: number) => number;
    readonly wf_norm: (a: number, b: number) => [number, number];
    readonly wf_pick: (a: number, b: number, c: number, d: number) => [number, number];
    readonly wf_score: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_externrefs: WebAssembly.Table;
    readonly __wbindgen_malloc: (a: number, b: number) => number;
    readonly __wbindgen_realloc: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_free: (a: number, b: number, c: number) => void;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
