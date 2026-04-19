# LM Studio Benchmark

A comprehensive local LLM benchmarking system that integrates with LM Studio's OpenAI-compatible API to evaluate and compare model performance on web development tasks.

## Features

- **5 Comprehensive Benchmark Tests**: Media Dashboard, Browser Game, Blog Page, Fashion Landing, Web OS
- **Dynamic Model Loading**: Automatically loads and unloads models for memory efficiency
- **Advanced Scoring System**: 0-10 scale rubric with automated feature detection
- **Parallel Execution**: Run tests concurrently for faster benchmarking
- **HTML Report Viewer**: Beautiful, interactive web interface for results
- **Model Comparison**: Side-by-side performance analysis
- **Model Management**: Manual load/unload control and status monitoring
- **Comprehensive Logging**: Detailed metrics and debugging information
- **Configurable**: Flexible JSON configuration system

## Documentation

We've created comprehensive, beginner-friendly documentation to help you get started and master the tool:

### Getting Started
- **[Quick Start Guide](docs/01-quick-start.md)** - Get up and running in 5 minutes
- **[Installation Guide](docs/02-installation.md)** - Detailed setup instructions
- **[System Requirements](docs/03-requirements.md)** - What you need to run the tool

### Using the Tool
- **[CLI Usage Guide](docs/04-cli-usage.md)** - Command-line interface complete reference
- **[Web UI Guide](docs/05-web-ui.md)** - Interactive web interface tutorial
- **[Configuration Guide](docs/06-configuration.md)** - Customize settings and options

### Understanding Benchmarks
- **[Benchmark Tests Explained](docs/07-benchmarks.md)** - What each test evaluates
- **[Scoring System](docs/08-scoring.md)** - How models are scored and ranked
- **[Results Analysis](docs/09-results.md)** - Understanding your benchmark results

### Advanced Topics
- **[API Reference](docs/10-api.md)** - REST API documentation
- **[Troubleshooting](docs/11-troubleshooting.md)** - Common issues and solutions
- **[Contributing](docs/12-contributing.md)** - How to contribute to the project

**New to the tool?** Start with the [Quick Start Guide](docs/01-quick-start.md) for the fastest way to get benchmarking!

## Quick Start

### Prerequisites

1. **Node.js** (v16 or higher)
2. **LM Studio** running with a model loaded
3. Git for cloning

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd lmstudio-benchmark

# Install dependencies
npm install

# Make CLI globally available (optional)
npm link
```

### Basic Usage

```bash
# List available models from LM Studio
lm-benchmark models

# Run all benchmark tests with default settings
lm-benchmark run

# Run with specific model
lm-benchmark run --model "your-model-name"

# Run specific tests
lm-benchmark run --tests "media_dashboard,game"

# Generate HTML report
lm-benchmark report

# Compare multiple models
lm-benchmark compare
```

### Model Management

The tool includes automatic model loading and unloading, plus manual control:

```bash
# List currently loaded models
lm-benchmark loaded

# Check model status
lm-benchmark status "model-name"

# Manual model loading/unloading
lm-benchmark load "model-name"
lm-benchmark unload "model-name"
```

### Advanced Options

```bash
# Keep model loaded after benchmark
lm-benchmark run --keep-loaded

# Disable auto-loading
lm-benchmark run --no-auto-load

# Disable auto-unloading
lm-benchmark run --no-unload-after
```

### HTML Report Viewer

For the best experience, use the interactive HTML report:

```bash
# Generate a detailed HTML report
npm run benchmark -- report

# Open the report in your browser
open results/report.html
```

The HTML report provides:
- **Interactive Controls**: Filter and sort results
- **Beautiful Charts**: Visual score comparisons
- **Live Previews**: Click to view generated websites
- **Model Comparison**: Side-by-side analysis

## 📋 Available Commands

### `lm-benchmark models`
Lists all available models from LM Studio.

```bash
lm-benchmark models
```

### `lm-benchmark run`
Runs the benchmark suite with various options:

```bash
# Basic usage
lm-benchmark run

# With custom model and temperature
lm-benchmark run --model "llama-3-8b" --temperature 0.5

# Run specific tests
lm-benchmark run --tests "media_dashboard,blog"

# Custom output directory
lm-benchmark run --output "./my-results"

# Enable parallel execution (configure in config)
lm-benchmark run --parallel

# Custom timeout and retries
lm-benchmark run --timeout 180000 --retries 3
```

**Options:**
- `-m, --model <model>`: Model name to use
- `-t, --temperature <n>`: Temperature (default: 0.7)
- `-o, --output <dir>`: Output directory (default: ./results)
- `-s, --tests <ids>`: Comma-separated test IDs
- `--timeout <ms>`: Timeout per test in ms (default: 300000)
- `--retries <n>`: Retries for failed tests (default: 2)
- `--list-models`: List available models before running

### `lm-benchmark report`
Generate an interactive HTML report viewer:

```bash
# Generate report with default settings
lm-benchmark report

# Custom output path
lm-benchmark report --output "./my-report.html"

# Custom results directory
lm-benchmark report --dir "./my-results"
```

### `lm-benchmark compare`
Compare benchmark results between multiple models:

```bash
# Compare all available models
lm-benchmark compare

# Compare specific models
lm-benchmark compare --models "model1,model2,model3"

# Custom results directory
lm-benchmark compare --dir "./my-results"
```

## ⚙️ Configuration

The system uses a JSON configuration file located at `config/default.json`. You can customize:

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

### Configuration Options

- **api**: LM Studio API connection settings
- **model**: Default model parameters
- **benchmark**: Test execution and output settings
- **scoring**: Scoring system configuration
- **logging**: Logging level and output settings

## 📊 Benchmark Tests

### 1. Media Dashboard
Tests ability to create a comprehensive media management interface with:
- Grid layout with search/filter functionality
- Lightbox/modal preview system
- Responsive design
- Sample data integration

### 2. Browser Game (Snake)
Evaluates game development capabilities with:
- Classic gameplay mechanics
- Score tracking and game state management
- Keyboard and touch controls
- Collision detection and game over logic

### 3. Blog Page
Assesses content presentation skills with:
- Typography and readability focus
- Table of contents with navigation
- Reading progress indicators
- Dark/light mode toggle

### 4. Fashion Landing Page
Tests design and aesthetic capabilities with:
- Hero sections and visual impact
- Product showcases with hover effects
- Newsletter integration
- Premium, fashion-forward design

### 5. Web OS Simulation
Evaluates complex interactive development with:
- Desktop environment simulation
- Draggable, resizable windows
- Multiple application interfaces
- Taskbar and system integration

## 🎯 Scoring System

Each test is scored on a 0-10 scale across five categories:

### UI Quality (0-10)
- DOCTYPE and proper HTML structure
- CSS styling and visual design
- Modern CSS features (Grid, Flexbox, Custom Properties)
- Color usage, spacing, and typography

### Functionality (0-10)
- JavaScript implementation
- Interactive elements and event handling
- Test-specific feature completion
- User experience and flow

### Code Structure (0-10)
- Semantic HTML5 elements
- Proper document structure
- Code organization and comments
- Best practices adherence

### Responsiveness (0-10)
- Viewport meta tag inclusion
- Media query implementation
- Mobile-friendly layouts
- Touch interaction support

### Creativity (0-10)
- Code complexity and length
- Advanced features (animations, transitions)
- Innovative solutions
- Overall polish and attention to detail

## 📈 Results and Reports

### File Structure
Results are organized as follows:
```
results/
├── model-name/
│   ├── media_dashboard.html
│   ├── media_dashboard.json
│   ├── game.html
│   ├── game.json
│   └── ...
├── summary.json
└── report.html
```

### HTML Report Viewer
The generated HTML report provides:
- **Model Overview**: Average scores and performance metrics
- **Test Details**: Individual test results with scores
- **Interactive Preview**: Click to view generated HTML
- **Comparison Tables**: Side-by-side model analysis
- **Filtering and Sorting**: Customizable result views

### Logging
Comprehensive logging includes:
- **Console Output**: Color-coded log levels
- **File Logging**: Daily log files in `./logs/`
- **Raw Responses**: Optional API response storage
- **Performance Metrics**: Timing and usage statistics

## 🔧 Advanced Usage

### Parallel Execution
Enable parallel processing for faster benchmarking:

```json
{
  "benchmark": {
    "runParallel": true,
    "parallelLimit": 3
  }
}
```

### Custom Test Suites
Modify `config/default.json` to run specific tests:

```json
{
  "benchmark": {
    "tests": ["media_dashboard", "blog"]
  }
}
```

### Logging Configuration
Adjust logging verbosity:

```json
{
  "logging": {
    "level": "debug",
    "logToFile": true,
    "saveRaw": true
  }
}
```

Log levels: `error`, `warn`, `info`, `debug`, `trace`

## 🐛 Troubleshooting

### Common Issues

**LM Studio Connection Failed**
- Ensure LM Studio is running
- Check that a model is loaded
- Verify API endpoint: `http://localhost:1234/v1`

**Tests Timing Out**
- Increase timeout value: `--timeout 600000`
- Check model performance and system resources
- Reduce `maxTokens` in configuration

**Poor Scoring Results**
- Verify model is properly loaded in LM Studio
- Adjust temperature for more/less creativity
- Check prompt formatting and test requirements

**Report Generation Fails**
- Ensure results directory exists
- Check file permissions
- Verify JSON result files are valid

### Debug Mode
Enable detailed logging for troubleshooting:

```bash
lm-benchmark run --debug
```

Or configure in `config/default.json`:

```json
{
  "logging": {
    "level": "debug",
    "saveRaw": true
  }
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- LM Studio for providing the local LLM platform
- OpenAI for the compatible API specification
- The open-source community for inspiration and tools

## 📞 Support

For issues, questions, or feature requests:
- Create an issue on GitHub
- Check existing documentation
- Review troubleshooting section

---

**Happy Benchmarking!** 🚀
