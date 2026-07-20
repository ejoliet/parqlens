# parqlens

Drop Parquet files or point at S3/HTTP and get schema drift, partition health, row-group stats, and "why is this slow" — DuckDB-Wasm in the browser, nothing uploaded.

## Run (Phase 0 spike)

Serve statically and open in a browser (drag&drop needs a real origin, not `file://`):

```
python3 -m http.server 8000
```

Then open http://localhost:8000/index.html.

- Drag & drop a local `.parquet` file (try `fixtures/plain.parquet` or the schema-drift pair in `fixtures/dt=2026-06-01/` vs `fixtures/dt=2026-06-02/`).
- Or paste an HTTPS Parquet URL and click "Load URL".

To verify the footer-only remote read guarantee: open browser DevTools → Network tab, load a remote URL, and confirm only small Range requests fire (KB, not the whole file).

## Implemented (Phase 0)

- Local file drag&drop → `parquet_metadata()` / `parquet_schema()` rendered as tables.
- Remote HTTPS URL → same, via DuckDB-Wasm's bundled httpfs range reads.
- XSS-safe rendering (all file-derived strings escaped before DOM insertion).
- Pinned DuckDB-Wasm version (no `latest`/`-dev` tags) — see STATUS.md.
- Recent URLs persisted to `localStorage['pl.recent']`, excluding any URL containing an `X-Amz-` query param (presigned S3 credentials are never persisted).

## Not yet implemented

Everything from Phases 1-5 of the full RDD: fixtures+engine-seam test harness, schema-drift/partition-health Analyzer, Report/Canvas view, opt-in data-tier sampling, licensing. This is the Phase 0 spike only.
