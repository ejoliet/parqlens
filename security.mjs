// Shared by index.html (via <script type="module"> import) and security.test.mjs.
// Single source of truth for the two security-critical pure functions in Phase 0.

export function isPresigned(url) {
  return /[?&]X-Amz-/i.test(url);
}

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));
}
