# Scripts

One line per script: name, purpose, example. Run from the repo root in PowerShell.

| Script | Purpose | Example |
|---|---|---|
| `tools/csp-hash.js` | Rewrites the CSP `script-src` hash of the inline `<script>` in `readytoroll.html` (B21; no `unsafe-inline`). Run after any edit to the inline script. `--check` exits 1 when stale (the deploy runs it), `--dry-run` prints without writing. | `node tools/csp-hash.js --check` |
