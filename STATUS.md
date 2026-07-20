# parqlens — Phase 0 Spike Status

## Decisions

- **DuckDB-Wasm pinned version: `@duckdb/duckdb-wasm@1.32.0`** — highest stable on npm/jsDelivr as of 2026-07-16; no stable 1.33.x exists (all 1.33.x are `-dev` prereleases, and the npm `latest` dist-tag currently points at `1.33.1-dev57.0`, a dev build — never use `latest`). Verified `https://cdn.jsdelivr.net/npm/@duckdb/duckdb-wasm@1.32.0/dist/duckdb-browser.mjs` serves HTTP 200.

## GO/NO-GO

**Verdict: NO-GO (gate unverified — not a design failure).**

RDD Phase 0 gate: "Footer-only remote read confirmed in network tab (KB, not MB)?"

**Blocking reason:** Neither worker-implementer nor worker-reviewer could drive a real browser (no Playwright/Puppeteer/DevTools in either environment), so the two gate observations were never made from the app itself:
1. No observed app-level network trace of DuckDB-Wasm httpfs issuing KB-range requests during `parquet_metadata()`/`parquet_schema()` on a remote file.
2. Local drag&drop was never exercised (needs real drag events + a File object).

**Evidence in favor (mechanism-level, not sufficient to pass the gate as written):**
- Reviewer curl-verified the Range-read mechanism against a real remote 47,673,370-byte (~45 MB) public parquet file (NYC TLC on CloudFront, `Accept-Ranges: bytes`): a Range request for the last 8 KB returned HTTP 206 with exactly 8,192 bytes (0.017% of the file) — KB-not-MB is achievable over the real network.
- All 5 RDD security preflight checks PASS (presigned-URL localStorage guard traced + unit-tested, .gitignore `*.pem`, XSS escaping on all file-derived DOM writes, no build step/server, exact-pinned CDN 1.32.0 independently confirmed via `x-jsd-version` header).
- `python3 -m http.server` serves index.html and security.mjs correctly (200).

**To flip to GO:** open `index.html` in a real browser (served over HTTP, not `file://`), load a large remote parquet URL with DevTools Network tab open, confirm total transferred for a metadata read is KB-range, and drag&drop a local parquet file to confirm it renders. Estimated effort: minutes, human-with-browser required.
