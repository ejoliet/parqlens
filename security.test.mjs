// Run: node security.test.mjs
import assert from "node:assert/strict";
import { isPresigned, escapeHtml } from "./security.mjs";

// presigned S3 URLs (credentials) must be detected regardless of position/case
assert.equal(isPresigned("https://b.s3.amazonaws.com/f.parquet?X-Amz-Signature=abc"), true);
assert.equal(isPresigned("https://b.s3.amazonaws.com/f.parquet?a=1&X-Amz-Expires=900"), true);
assert.equal(isPresigned("https://b.s3.amazonaws.com/f.parquet?x-amz-date=20260716"), true);
assert.equal(isPresigned("https://example.com/plain.parquet"), false);
assert.equal(isPresigned("https://example.com/plain.parquet?foo=bar"), false);

// file-derived strings must never be interpretable as HTML after escaping
assert.equal(escapeHtml('<img src=x onerror=alert(1)>'), "&lt;img src=x onerror=alert(1)&gt;");
assert.equal(escapeHtml(`col"'&<>`), "col&quot;&#39;&amp;&lt;&gt;");

console.log("security.test.mjs: all assertions passed");
