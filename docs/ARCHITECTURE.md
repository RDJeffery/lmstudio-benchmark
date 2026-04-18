# LM Studio Benchmark Architecture

Overview
- A lean, local benchmarking tool for LM Studio, exposing an OpenAI-compatible chat API endpoint.
- The Phase 1 UI is a static HTML dashboard that reads summary.json and per-test HTML previews from the results directory.
- Built with Node.js, modular design, and no heavy frameworks. All components run locally.

Core Modules
- API Client: LMStudioClient – wraps /v1/chat/completions with model, temperature, and max_tokens.
- Benchmark Runner: BenchmarkRunner – orchestrates prompts, collects responses, records timing, and can score outputs.
- Prompts: Benchmark prompts – a curated set of HTML-first prompts that require a single HTML file output with inline assets.
- Storage: Results storage – writes HTML results and raw JSON responses to /results.
- Scoring: Simple rubric scorer – assigns UI quality, functionality, structure, responsiveness, and creativity.
- Config: Lightweight configuration loader – merges defaults with user overrides.
- CLI: Command-line interface – supports running the suite, selecting model/temperature, and output directory.

Data Flow & Interactions
- User or CLI invokes a run command with model, temperature, tests, and output dir.
- CLI loads config via config/index.js, then instantiates BenchmarkRunner with the merged config.
- BenchmarkRunner iterates tests, for each test sends a chat request to LM Studio via LMStudioClient.chat, collects response and timing.
- If scoring is enabled, results are scored using scoreHtmlResult.
- Outputs are persisted: per-test HTML files and optional raw JSON (and a summary.json).

Interfaces
- LMStudioClient.chat(prompt, options): Promise<{ response, usage, duration }>
- BenchmarkRunner.runAllTests(testIds?): Promise<results>
- getAllPrompts(), getPrompt(id), getPromptIds(): prompt management
- saveResult(modelName, testId, htmlContent, rawResponse): Promise<{ htmlPath }>
- loadConfig(configPath?): Promise<config>

Extensibility & Best Practices
- New prompts can be added by extending the benchmark-prompts module; the runner automatically discovers tests by IDs.
- Models can be added by updating the config; the runner uses the model fields to configure the API request.
- Scoring can be extended with richer rubrics or external validators.

Testing Plan
- Unit tests for LMStudioClient (mock API), scoring function, and prompt retrieval utilities.
- End-to-end smoke test by spinning up a local LM Studio model and running the CLI against a small subset of prompts.
