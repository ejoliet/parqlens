# parqlens Phase 0 spike spec

Single-file browser Parquet inspector. No build step, no server. Trust guarantee: no data leaves browser.

## Deliverable
`index.html` — one file, vanilla JS, loads DuckDB-Wasm from pinned jsDelivr CDN (exact semver, no `latest`/`-dev` tags) via official `getJsDelivrBundles()`/`duckdb.selectBundle()` pattern.

## Engine seam
```js
// AIDEV-NOTE: engine seam
const Engine = {
  init(pinnedBundle) {...},
  registerFile(file) {...},   // local File object (drag&drop)
  attachUrl(url) {...},       // remote https URL, httpfs range reads
  meta(sql) {...}             // returns rows, e.g. parquet_metadata()/parquet_schema()
};
```
All DuckDB access goes through this seam only.

## UI (minimal)
- Drag&drop zone for local Parquet file.
- Text input for HTTPS Parquet URL + "load" button.
- On load: run `parquet_metadata()` and `parquet_schema()` against the file/url, render result as HTML table.
- No frameworks. Escape all file-derived strings (column names, file paths) before inserting into DOM — these come from attacker-controllable files. No raw `innerHTML` with unescaped data.

## Security (must hold, not just implemented)
- Presigned S3 URLs (query params starting `X-Amz-`) are credentials: NEVER write them to localStorage (`pl.recent`) or into any exported report.
- `.gitignore` must include `*.pem`.

## Fixtures (`fixtures/`)
Create via local `duckdb` CLI (`COPY ... TO ... (FORMAT PARQUET)`):
1. `fixtures/plain.parquet` — small normal file, few rows/cols.
2. Schema drift pair: `fixtures/dt=2026-06-01/data.parquet` with a column `ts INT64`, and `fixtures/dt=2026-06-02/data.parquet` with same column name `ts` but type `VARCHAR`.
3. `fixtures/tiny.parquet` — <10KB file.

## GO/NO-GO gate (Phase 0 exit criteria)
"Footer-only remote read confirmed in network tab (KB, not MB)?" — i.e. loading `parquet_metadata()` on a remote HTTPS parquet file must only fetch the footer via HTTP Range, not the whole file.

## Docs
- `implementation-notes.md` at repo root: one line per non-obvious decision, timestamped, format `TIMESTAMP: decision — why — alternative rejected`. Use `DEVIATION:` prefix for conservative choices made under ambiguity; don't stop to ask unless truly blocking.
- `README.md`: one-line purpose statement, how to run the Phase 0 spike (just open index.html / serve statically), what's implemented vs not-yet (phases 1-5 from full RDD are out of scope for this spike).

## Out of scope (do not build)
Fixtures+engine seam abstraction beyond above, Analyzer, Report/Canvas view, data-tier sampling, licensing. Only Phase 0.
