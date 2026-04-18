# LM Studio Benchmark CLI Cheatsheet (Phase 1)

Phase 1: Running benchmarks via CLI
- Run all tests with defaults (model: local-model, default temperature)
  - node src/cli.js run
  - or: npm run benchmark (from lmstudio-benchmark root)
- Run a subset of tests (comma-separated test IDs)
  - node src/cli.js run --tests media_dashboard,game
- Override model and temperature
  - node src/cli.js run --model "local-model" --temperature 0.8
- Change output directory
  - node src/cli.js run --output "./results"
- View results
  - Summary: results/summary.json
  - Per-test HTML previews: results/<model-name>/<test-id>.html
- Quick static UI view (Phase 1)
  - Serve the Phase 1 static dashboard (UI) from the repo root or UI folder and open in a browser
  - Python: cd lmstudio-benchmark/ui/static-dashboard; python -m http.server 8000
  - Open: http://localhost:8000

Phase 2: Phase 2 plan (UI server)
- Phase 2 introduces a lightweight UI server (Express) to host /api/results and serve a dashboard UI with dynamic data. This will enable cross-model review and live data fetching.
- Start the Phase 2 server after installing its package:
  - cd lmstudio-benchmark/ui-server
  - npm i
  - npm start (or: node server.js if you prefer)
- Access the API at http://localhost:3000/api/results/summary
- Access the static dashboard at http://localhost:3000/dashboard/index.html (or /dashboard/) when wired up
