# Quick Start Guide

Get up and running with LM Studio Benchmark in just 5 minutes! This guide will walk you through everything you need to start benchmarking your local LLMs.

## What You'll Need

Before we start, make sure you have:

- **LM Studio** installed and running
- **A model loaded** in LM Studio (any local model will work)
- **Node.js** installed (version 16 or higher)
- **Basic command line knowledge** (don't worry, we'll show you the commands!)

## Step 1: Install the Benchmark Tool

First, let's get the benchmark tool installed on your system.

```bash
# Clone the repository
git clone https://github.com/your-repo/lmstudio-benchmark.git
cd lmstudio-benchmark

# Install dependencies
npm install
```

That's it! The tool is now installed and ready to use.

## Step 2: Verify LM Studio is Running

Make sure LM Studio is running with a model loaded:

1. Open LM Studio
2. Load any model (Llama, Mistral, etc.)
3. Wait for the model to fully load
4. Keep LM Studio running in the background

## Step 3: Run Your First Benchmark

Now let's run a quick benchmark to see everything working:

```bash
# List available models (optional but recommended)
npm run benchmark -- models

# Run a quick benchmark with one test
npm run benchmark -- run --tests "media_dashboard"
```

You should see output like this:
```
Running: your-model-name
Starting test: media_dashboard
Test completed: media_dashboard (45.2s)
Complete: 1 passed, 0 failed
Summary: ./results/summary.json
```

## Step 4: View Your Results

Great! You've just run your first benchmark. Let's see the results:

### Method 1: Web Interface (Recommended)

```bash
# Start the web UI
cd ui-server
npm start
```

Now open your browser and go to: **http://localhost:3000/dashboard3/**

You'll see:
- Your benchmark results with scores
- Interactive preview of generated content
- Beautiful charts and comparisons

### Method 2: Command Line

```bash
# Generate a detailed HTML report
npm run benchmark -- report

# Open the report in your browser
open results/report.html
```

## Step 5: Try the Web Interface

The web interface makes benchmarking much easier:

1. **Select Your Model**: Choose from available models in LM Studio
2. **Pick Tests**: Select which benchmarks to run
3. **Configure Settings**: Adjust temperature, enable parallel execution
4. **Run Benchmark**: Click "Run Benchmark" and watch live progress
5. **View Results**: See scores, previews, and detailed analysis

## What Just Happened?

You've successfully:
- Installed the LM Studio Benchmark tool
- Connected it to your local LM Studio instance
- Run a benchmark test on your model
- Generated and viewed results

The tool tested your model's ability to create a **Media Dashboard** - a web application with search, grid layout, and interactive features. Your model was scored on:
- **UI Quality** (0-10): Visual design and styling
- **Functionality** (0-10): Interactive features and JavaScript
- **Code Structure** (0-10): HTML organization and best practices
- **Responsiveness** (0-10): Mobile-friendly design
- **Creativity** (0-10): Innovation and polish

## Next Steps

Now that you're up and running, try these:

### Run All Benchmark Tests
```bash
npm run benchmark -- run
```

### Compare Different Models
```bash
# Run benchmark with Model A
npm run benchmark -- run --model "model-a-name"

# Run benchmark with Model B  
npm run benchmark -- run --model "model-b-name"

# Compare results
npm run benchmark -- compare
```

### Explore Advanced Features
- [CLI Usage Guide](04-cli-usage.md) - Learn all command options
- [Web UI Guide](05-web-ui.md) - Master the interface
- [Configuration Guide](06-configuration.md) - Customize settings

## Need Help?

If anything didn't work as expected:

1. **Check LM Studio**: Make sure it's running with a model loaded
2. **Verify Node.js**: Run `node --version` (should be 16+)
3. **Check the port**: Make sure port 3000 isn't in use
4. **Visit Troubleshooting**: [Troubleshooting Guide](11-troubleshooting.md)

## Congratulations! 

You're now ready to benchmark your local LLMs like a pro! The tool will help you understand your model's strengths and weaknesses across different web development tasks.

**Pro Tip**: Start with the web interface for the best experience - it's much more intuitive than the command line!

---

**Ready to dive deeper?** Check out the [Installation Guide](02-installation.md) for detailed setup instructions or the [CLI Usage Guide](04-cli-usage.md) to master all the command options.
