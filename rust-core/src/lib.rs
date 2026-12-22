//! High-speed learning engine.
//!
//! Bit-exact ports of the spaced-repetition and scoring routines so results
//! are identical across native and WebAssembly builds.

use wasm_bindgen::prelude::*;

/// Lowercase, keep `a-z`, apostrophe and spaces, collapse whitespace.
pub fn norm_en(s: &str) -> String {
    let mut out = String::with_capacity(s.len());
    for c in s.to_lowercase().chars() {
        if matches!(c, 'a'..='z' | '\'' | ' ') {
            out.push(c);
        } else if c.is_whitespace() {
            out.push(' ');
        } else {
            out.push(' ');
        }
    }
    out.split_whitespace().collect::<Vec<_>>().join(" ")
}

/// Levenshtein distance over characters.
pub fn levenshtein(a: &str, b: &str) -> usize {
    let a: Vec<char> = a.chars().collect();
    let b: Vec<char> = b.chars().collect();
    let (m, n) = (a.len(), b.len());
    if m == 0 {
        return n;
    }
    if n == 0 {
        return m;
    }
    let mut prev: Vec<usize> = (0..=n).collect();
    let mut cur = vec![0; n + 1];
    for i in 1..=m {
        cur[0] = i;
        for j in 1..=n {
            let cost = usize::from(a[i - 1] != b[j - 1]);
            cur[j] = (prev[j] + 1).min(cur[j - 1] + 1).min(prev[j - 1] + cost);
        }
        std::mem::swap(&mut prev, &mut cur);
    }
    prev[n]
}

/// 0–100 pronunciation similarity (mirrors the TypeScript scorer).
pub fn pronunciation_score(target: &str, heard: &str) -> u8 {
    let t = norm_en(target);
    let h = norm_en(heard);
    if h.is_empty() {
        return 0;
    }
    let len = t.chars().count().max(1) as f64;
    let dist = levenshtein(&t, &h) as f64;
    ((1.0 - dist / len) * 100.0).max(0.0).round().clamp(0.0, 100.0) as u8
}

fn fnv_seed(seed: &str) -> u32 {
    let mut h: u32 = 2166136261;
    for cu in seed.encode_utf16() {
        h ^= cu as u32;
        h = h.wrapping_mul(16777619);
    }
    h
}

struct Rng(u32);

impl Rng {
    fn next_f64(&mut self) -> f64 {
        let mut h = self.0;
        h = (h ^ (h >> 15)).wrapping_mul(2246822507);
        h = (h ^ (h >> 13)).wrapping_mul(3266489909);
        h ^= h >> 16;
        self.0 = h;
        f64::from(h) / 4294967296.0
    }
}

/// Deterministic Fisher–Yates pick of `n` indices out of `len`.
pub fn seeded_pick(len: usize, n: usize, seed: &str) -> Vec<u32> {
    let mut rng = Rng(fnv_seed(seed));
    let mut idx: Vec<u32> = (0..len as u32).collect();
    for i in (1..idx.len()).rev() {
        let j = (rng.next_f64() * (i + 1) as f64) as usize;
        idx.swap(i, j);
    }
    idx.truncate(n.min(idx.len()));
    idx
}

/// Leitner gaps in days per box 0..=5.
pub const LEITNER_GAPS: [u32; 6] = [0, 1, 3, 7, 14, 30];

/// Next review timestamp (ms since epoch) for a box.
pub fn leitner_next(box_idx: u8, now_ms: f64) -> f64 {
    let gap = LEITNER_GAPS[(box_idx.min(5)) as usize] as f64;
    now_ms + gap * 86_400_000.0
}

// ---------------- WebAssembly exports ----------------

/// Normalized English text.
#[wasm_bindgen(js_name = wf_norm)]
pub fn wf_norm(s: &str) -> String {
    norm_en(s)
}

/// Levenshtein distance.
#[wasm_bindgen(js_name = wf_lev)]
pub fn wf_lev(a: &str, b: &str) -> u32 {
    levenshtein(a, b) as u32
}

/// 0–100 pronunciation score.
#[wasm_bindgen(js_name = wf_score)]
pub fn wf_score(target: &str, heard: &str) -> u8 {
    pronunciation_score(target, heard)
}

/// Deterministic pick of indices.
#[wasm_bindgen(js_name = wf_pick)]
pub fn wf_pick(len: u32, n: u32, seed: &str) -> Vec<u32> {
    seeded_pick(len as usize, n as usize, seed)
}

/// Next review timestamp in ms for a Leitner box.
#[wasm_bindgen(js_name = wf_next)]
pub fn wf_next(box_idx: u8, now_ms: f64) -> f64 {
    leitner_next(box_idx, now_ms)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn norm_vectors() {
        assert_eq!(norm_en("Hello, World!"), "hello world");
        assert_eq!(norm_en("  A  B "), "a b");
        assert_eq!(norm_en("What's up?"), "what's up");
        assert_eq!(norm_en("I'M 5!"), "i'm");
    }

    #[test]
    fn lev_vectors() {
        assert_eq!(levenshtein("kitten", "sitting"), 3);
        assert_eq!(levenshtein("", "abc"), 3);
        assert_eq!(levenshtein("abc", ""), 3);
        assert_eq!(levenshtein("same", "same"), 0);
    }

    #[test]
    fn score_vectors() {
        assert_eq!(pronunciation_score("hello world", "hello world"), 100);
        assert_eq!(pronunciation_score("abc", ""), 0);
        assert_eq!(pronunciation_score("I love apples", "i love apple"), 92);
    }

    #[test]
    fn shuffle_matches_reference_implementation() {
        // Vectors produced by the TypeScript reference implementation.
        assert_eq!(
            seeded_pick(12, 12, "2026-12-22"),
            vec![3, 11, 1, 5, 2, 10, 8, 0, 9, 7, 6, 4]
        );
        assert_eq!(seeded_pick(8, 5, "lingo"), vec![0, 3, 4, 7, 1]);
        // Deterministic across calls.
        assert_eq!(
            seeded_pick(20, 7, "quiz"),
            seeded_pick(20, 7, "quiz")
        );
    }

    #[test]
    fn leitner_schedule() {
        assert_eq!(leitner_next(0, 1000.0), 1000.0);
        assert_eq!(leitner_next(3, 0.0), 7.0 * 86_400_000.0);
        assert_eq!(leitner_next(9, 0.0), 30.0 * 86_400_000.0);
    }
}
