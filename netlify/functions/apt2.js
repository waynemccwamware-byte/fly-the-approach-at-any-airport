// v0.3 / v1.55 (12-Dec-2026): same as apt.js under a new address, so the edge cache entries apt.js picked up
// under its old mixed Netlify-Vary rules (one search's answer served for another) are never read again.
exports.handler = require('./apt').handler;
