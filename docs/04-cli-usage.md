# CLI Usage Guide

This comprehensive guide covers everything you need to know about using the LM Studio Benchmark tool from the command line. Whether you're a beginner or advanced user, you'll find all the options and examples you need.

## Getting Started with the CLI

### Basic Command Structure

All commands follow this pattern:

```bash
npm run benchmark -- [command] [options]
```

Or if you installed globally:

```bash
lm-benchmark [command] [options]
```

### Available Commands

The tool provides eight main commands:

1. **`models`** - List available models from LM Studio
2. **`run`** - Execute benchmark tests
3. **`report`** - Generate HTML reports
4. **`compare`** - Compare results between models
5. **`load`** - Manually load a model
6. **`unload`** - Manually unload a model
7. **`loaded`** - List currently loaded models
8. **`status`** - Check if a model is loaded

## Command: `models`

Lists all models currently loaded in LM Studio.

### Basic Usage
```bash
npm run benchmark -- models
```

### Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--url` | `-u` | LM Studio API URL | `http://localhost:1234/v1` |

### Examples

```bash
# List models with default URL
npm run benchmark -- models

# List models with custom URL
npm run benchmark -- models --url http://localhost:8080/v1

# Use short option
npm run benchmark -- models -u http://localhost:8080/v1
```

### Sample Output
```
Fetching models from LM Studio...

Available models:

  1. llama-3-8b-instruct
  2. mistral-7b-instruct
  3. codellama-7b-instruct

Use --model <name> with run command to select a model.
```

---

## Command: `run`

This is the main command for executing benchmark tests.

### Basic Usage
```bash
npm run benchmark -- run
```

### Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--model` | `-m` | Model name to use | First available model |
| `--temperature` | `-t` | Temperature (0.0-2.0) | `0.7` |
| `--output` | `-o` | Output directory | `./results` |
| `--tests` | `-s` | Comma-separated test IDs | All tests |
| `--timeout` | | Timeout per test (ms) | `300000` |
| `--retries` | | Retries for failed tests | `2` |
| `--list-models` | | List models before running | `false` |

### Test IDs

You can specify individual tests using these IDs:

| ID | Test Name | Description |
|----|------------|-------------|
| `media_dashboard` | Media Dashboard | Media management interface |
| `game` | Browser Game | Snake game implementation |
| `blog` | Blog Page | Article page with typography |
| `fashion` | Fashion Landing | Fashion brand landing page |
| `web_os` | Web OS | Desktop simulation |

### Examples

#### Basic Examples
```bash
# Run all tests with default settings (auto-loads model)
npm run benchmark -- run

# Run with specific model (auto-loads if needed)
npm run benchmark -- run --model "llama-3-8b-instruct"

# Run specific tests
npm run benchmark -- run --tests "media_dashboard,game"

# Run with custom temperature
npm run benchmark -- run --temperature 0.3

# Change output directory
npm run benchmark -- run --output "./my-results"
```

#### Model Management Examples
```bash
# Keep model loaded after benchmark (don't auto-unload)
npm run benchmark -- run --keep-loaded

# Disable automatic model loading
npm run benchmark -- run --no-auto-load

# Disable automatic unloading
npm run benchmark -- run --no-unload-after

# Run with manual model control
npm run benchmark -- load "model-name"
npm run benchmark -- run --model "model-name" --keep-loaded
npm run benchmark -- unload "model-name"
```

#### Advanced Examples
```bash
# Run single test with custom settings
npm run benchmark -- run --tests "media_dashboard" --temperature 0.8 --timeout 600000

# Run tests with more retries for unstable connections
npm run benchmark -- run --retries 5

# List models then run (interactive)
npm run benchmark -- run --list-models

# Combine multiple options
npm run benchmark -- run -m "mistral-7b" -t 0.5 -s "blog,fashion" -o "./custom-results"
```

#### Parallel Execution
```bash
# Enable parallel execution (configure in config file)
npm run benchmark -- run --parallel

# Or configure in config/default.json:
{
  "benchmark": {
    "runParallel": true,
    "parallelLimit": 3
  }
}
```

### Sample Output
```
Running: llama-3-8b-instruct
Starting test: media_dashboard
Test completed: media_dashboard (45.2s)
Starting test: game
Test completed: game (38.7s)
Starting test: blog
Test completed: blog (52.1s)
Starting test: fashion
Test completed: fashion (41.3s)
Starting test: web_os
Test completed: web_os (67.8s)

Complete: 5 passed, 0 failed
Summary: ./results/summary.json
```

### Understanding the Output

- **Test Duration**: Each test shows how long it took to complete
- **Results Summary**: Shows pass/fail count and summary file location
- **Error Messages**: Failed tests show error details

---

## Command: `report`

Generate beautiful HTML reports for viewing and sharing benchmark results.

### Basic Usage
```bash
npm run benchmark -- report
```

### Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--output` | `-o` | Output path for HTML | `./results/report.html` |
| `--dir` | `-d` | Results directory | `./results` |

### Examples

```bash
# Generate report with default settings
npm run benchmark -- report

# Custom output location
npm run benchmark -- report --output "./reports/my-report.html"

# Generate from different results directory
npm run benchmark -- report --dir "./backup-results"

# Use short options
npm run benchmark -- report -o "./report.html" -d "./results"
```

### Sample Output
```
Generating HTML report viewer...

Report generated: ./results/report.html
Open the file in your browser to view results.
```

### What the Report Includes

- **Model Overview**: Average scores and performance metrics
- **Test Details**: Individual test results with breakdowns
- **Interactive Previews**: Click to view generated HTML
- **Comparison Tables**: Side-by-side model analysis
- **Filtering Options**: Sort and filter results

---

## Command: `compare`

Compare benchmark results between multiple models.

### Basic Usage
```bash
npm run benchmark -- compare
```

### Options

| Option | Short | Description | Default |
|--------|-------|-------------|---------|
| `--models` | `-m` | Comma-separated model names | All available models |
| `--dir` | `-d` | Results directory | `./results` |

### Examples

```bash
# Compare all available models
npm run benchmark -- compare

# Compare specific models
npm run benchmark -- compare --models "llama-3-8b,mistral-7b"

# Compare from different directory
npm run benchmark -- compare --dir "./test-results"

# Use short option
npm run benchmark -- compare -m "model1,model2,model3"
```

### Sample Output
```
Comparing model results...

Model Comparison:
==================
Model	Media		Game		Blog		Fashion	WebOS	Average
llama-3-8b	7.2		6.8		8.1		7.5		6.9		7.3
mistral-7b	6.5		7.2		7.8		8.2		7.1		7.4

Detailed comparison report: ./results/comparison.html
```

### What Comparison Shows

- **Score Matrix**: All models vs all tests
- **Average Scores**: Overall performance ranking
- **Detailed Report**: HTML report with visualizations
- **Performance Gaps**: Where models excel or struggle

---

## Configuration Files

The CLI uses configuration files to store default settings:

### Default Configuration Location
```
config/default.json
```

### Sample Configuration
```json
{
  "api": {
    "baseUrl": "http://localhost:1234/v1",
    "timeout": 120000
  },
  "model": {
    "name": "local-model",
    "temperature": 0.7,
    "maxTokens": 4096,
    "topP": 0.95
  },
  "benchmark": {
    "outputDir": "./results",
    "runParallel": false,
    "parallelLimit": 3,
    "tests": [
      "media_dashboard",
      "game",
      "blog",
      "fashion",
      "web_os"
    ]
  },
  "scoring": {
    "enabled": true,
    "autoChecks": true,
    "detailedRubric": true
  },
  "logging": {
    "level": "info",
    "saveRaw": true,
    "logToFile": true
  }
}
```

### Using Custom Configuration

```bash
# Use custom config file
npm run benchmark -- run --config "./my-config.json"

# Or set environment variable
LM_BENCHMARK_CONFIG="./custom.json" npm run benchmark -- run
```

---

## Advanced Usage Patterns

### Batch Benchmarking

```bash
# Test multiple models with the same settings
for model in llama-3-8b mistral-7b codellama-7b; do
  echo "Testing $model..."
  npm run benchmark -- run --model "$model" --temperature 0.7
done

# Generate comparison report
npm run benchmark -- compare
```

### Performance Testing

```bash
# Test with different temperatures
for temp in 0.1 0.5 0.7 0.9 1.2; do
  echo "Testing with temperature $temp..."
  npm run benchmark -- run --model "llama-3-8b" --temperature "$temp" --output "./results/temp-$temp"
done
```

### Automated Workflows

```bash
#!/bin/bash
# Complete benchmark workflow

echo "Starting comprehensive benchmark..."

# 1. List available models
npm run benchmark -- models

# 2. Run benchmarks for each model
models=("llama-3-8b" "mistral-7b")

for model in "${models[@]}"; do
  echo "Benchmarking $model..."
  npm run benchmark -- run --model "$model" --retries 3
done

# 3. Generate reports
npm run benchmark -- report
npm run benchmark -- compare

# 4. Open results
open results/report.html

echo "Benchmark complete!"
```

---

## Output Files and Directory Structure

After running benchmarks, you'll get this structure:

```
results/
|
|-- model-name/
|   |-- media_dashboard.html    # Generated HTML
|   |-- media_dashboard.json    # Test data and scores
|   |-- game.html
|   |-- game.json
|   |-- blog.html
|   |-- blog.json
|   |-- fashion.html
|   |-- fashion.json
|   |-- web_os.html
|   |-- web_os.json
|
|-- summary.json                # Overall results summary
|-- report.html                 # Interactive HTML report
|-- comparison.html             # Model comparison report
```

### Understanding Result Files

- **`.html` files**: The actual generated content from the model
- **`.json` files**: Test metadata, scores, timing, and API responses
- **`summary.json`**: Consolidated results for all models
- **`report.html`**: Interactive web report viewer
- **`comparison.html`**: Side-by-side model comparison

---

## Tips and Best Practices

### Performance Tips

1. **Use Parallel Execution**: Enable in config for faster testing
2. **Adjust Timeout**: Increase for slower models or complex prompts
3. **Monitor Resources**: Watch CPU and memory usage during tests
4. **Batch Operations**: Group similar tests together

### Quality Tips

1. **Consistent Settings**: Use same temperature for fair comparisons
2. **Multiple Runs**: Run tests multiple times for consistency
3. **Test Different Models**: Compare across model families
4. **Save Raw Responses**: Enable for debugging and analysis

### Troubleshooting Tips

1. **Check LM Studio**: Ensure it's running with model loaded
2. **Verify URLs**: Confirm API endpoint is accessible
3. **Monitor Logs**: Check for error messages in output
4. **Test Single Command**: Start with simple tests before complex ones

---

## Common Workflows

### New Model Evaluation
```bash
# 1. Check if model is available
npm run benchmark -- models

# 2. Run quick test with one benchmark
npm run benchmark -- run --model "new-model" --tests "media_dashboard"

# 3. If successful, run full benchmark
npm run benchmark -- run --model "new-model"

# 4. Generate comparison with existing models
npm run benchmark -- compare --models "new-model,existing-model"
```

### Regular Performance Monitoring
```bash
# Weekly benchmark script
npm run benchmark -- run --model "production-model"
npm run benchmark -- report
# Archive results with date
mv results/report.html "reports/$(date +%Y-%m-%d).html"
```

### Research and Development
```bash
# Test parameter effects
for temp in 0.3 0.5 0.7 0.9; do
  npm run benchmark -- run --model "test-model" --temperature "$temp" --output "./results/temp-$temp"
done

# Analyze results
npm run benchmark -- compare --dir "./results"
```

---

## Model Management Commands

The benchmark tool includes powerful model management capabilities that work with LM Studio's API.

### Command: `load`

Manually load a model into memory.

```bash
npm run benchmark -- load "model-name"
```

**Example:**
```bash
npm run benchmark -- load "google/gemma-4-e4b"
# Output: Loading model: google/gemma-4-e4b
# Output: Model loaded successfully (2.3s)
```

### Command: `unload`

Manually unload a model from memory.

```bash
npm run benchmark -- unload "model-name"
```

**Example:**
```bash
npm run benchmark -- unload "google/gemma-4-e4b"
# Output: Unloading model: google/gemma-4-e4b
# Output: Model unloaded successfully
```

### Command: `loaded`

List all currently loaded models.

```bash
npm run benchmark -- loaded
```

**Example:**
```bash
npm run benchmark -- loaded
# Output: Currently loaded models:
# Output: - google/gemma-4-e4b (llm)
# Output: - mistralai/mistral-7b-instruct-v0.3 (llm)
```

### Command: `status`

Check if a specific model is loaded.

```bash
npm run benchmark -- status "model-name"
```

**Example:**
```bash
npm run benchmark -- status "google/gemma-4-e4b"
# Output: google/gemma-4-e4b: LOADED

npm run benchmark -- status "nonexistent-model"
# Output: nonexistent-model: NOT LOADED
```

## Integration with Other Tools

### CI/CD Integration
```bash
# GitHub Actions example
- name: Run Benchmark
  run: |
    npm run benchmark -- run --model "${{ matrix.model }}" --tests "media_dashboard"
    
- name: Upload Results
  uses: actions/upload-artifact@v3
  with:
    name: benchmark-results
    path: results/
```

### Data Analysis
```bash
# Export results for analysis
npm run benchmark -- compare
# Process comparison.html with Python/Excel for custom analysis
```

---

## Need Help?

- **Quick Reference**: Keep this guide handy for common commands
- **Configuration Guide**: [Configuration Guide](06-configuration.md) for detailed settings
- **Troubleshooting**: [Troubleshooting Guide](11-troubleshooting.md) for common issues
- **Web UI Alternative**: [Web UI Guide](05-web-ui.md) for graphical interface

---

**Ready to start benchmarking?** Try the [Quick Start Guide](01-quick-start.md) for your first benchmark, or dive right in with:

```bash
npm run benchmark -- run
```
