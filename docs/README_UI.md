Static UI Dashboard (Phase 1) for LM Studio Benchmark

- Location: lmstudio-benchmark/ui/static-dashboard
- Start a tiny static server to view locally, e.g.:
  1) Python: cd lmstudio-benchmark/ui/static-dashboard; python -m http.server 8000
  2) Node: npx http-server . -p 8000
- Open http://localhost:8000
- It reads summary.json from: ../../results/summary.json (relative to the UI folder)
- Per-test HTML previews are at results/<model>/<test-id>.html
- This is a read-only UI for Phase 1; Phase 2 will introduce a lightweight server for live querying.
