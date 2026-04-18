# Installation Guide

This comprehensive guide will walk you through installing the LM Studio Benchmark tool on your system. We'll cover everything from system requirements to troubleshooting common issues.

## System Requirements

### Minimum Requirements
- **Operating System**: Windows 10+, macOS 10.15+, or Linux (Ubuntu 18.04+)
- **Node.js**: Version 16.0 or higher
- **RAM**: 8GB (16GB recommended for larger models)
- **Storage**: 500MB free space for the tool + space for results
- **LM Studio**: Latest version with a local model loaded

### Recommended Requirements
- **Operating System**: Windows 11, macOS 12+, or Linux (Ubuntu 20.04+)
- **Node.js**: Version 18.0 or higher
- **RAM**: 16GB or more
- **Storage**: 2GB+ free space
- **Processor**: Modern multi-core CPU

## Step 1: Install Node.js

The benchmark tool requires Node.js to run. Here's how to install it:

### Option A: Official Installer (Recommended)

1. **Visit the Node.js website**: https://nodejs.org/
2. **Download the LTS version**: Look for the button that says "LTS" (Long Term Support)
3. **Run the installer**: 
   - Windows: Double-click the `.msi` file
   - macOS: Double-click the `.pkg` file
   - Linux: Follow the distro-specific instructions

4. **Verify installation**: Open your terminal/command prompt and run:
   ```bash
   node --version
   npm --version
   ```
   
   You should see version numbers (e.g., `v18.17.0` and `9.6.7`).

### Option B: Package Manager

#### macOS (using Homebrew)
```bash
brew install node
```

#### Ubuntu/Debian
```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### Windows (using Chocolatey)
```bash
choco install nodejs-lts
```

## Step 2: Install LM Studio

If you haven't already installed LM Studio:

1. **Download LM Studio**: https://lmstudio.ai/
2. **Install it**: Follow the installation wizard
3. **Launch LM Studio**: Start the application
4. **Download a model**: 
   - Browse the model library
   - Download a model like `Llama-3-8B-Instruct` or `Mistral-7B-Instruct`
   - Wait for the download to complete
5. **Load the model**: Click "Load" on your downloaded model

**Important**: Keep LM Studio running with a model loaded before using the benchmark tool.

## Step 3: Install the Benchmark Tool

Now let's install the benchmark tool itself:

### Option A: Git Clone (Recommended)

```bash
# Clone the repository
git clone https://github.com/your-repo/lmstudio-benchmark.git

# Navigate to the project directory
cd lmstudio-benchmark

# Install dependencies
npm install
```

### Option B: Direct Download

1. **Download the ZIP**: Click "Download ZIP" on the GitHub repository
2. **Extract it**: Unzip the file to your preferred location
3. **Open terminal**: Navigate to the extracted folder
4. **Install dependencies**:
   ```bash
   npm install
   ```

## Step 4: Verify Installation

Let's make sure everything is working correctly:

### Test the CLI
```bash
# Check if the tool is installed
npm run benchmark -- --help

# You should see a list of available commands
```

### Test LM Studio Connection
```bash
# List available models from LM Studio
npm run benchmark -- models
```

If you see your model listed, great! If not, check the troubleshooting section below.

### Test Web UI (Optional)
```bash
# Start the web server
cd ui-server
npm start
```

Then open http://localhost:3000/dashboard3/ in your browser.

## Directory Structure

After installation, your directory should look like this:

```
lmstudio-benchmark/
|
|-- src/                    # Source code
|   |-- api/               # LM Studio API client
|   |-- cli.js             # Command-line interface
|   |-- prompts/           # Benchmark test prompts
|   |-- scoring/           # Scoring system
|   |-- utils/             # Utility functions
|
|-- ui-server/             # Web interface server
|   |-- server.js          # Express server
|   |-- package.json       # Dependencies
|
|-- ui-dashboard/          # Web UI files
|   |-- index.html         # Main dashboard
|   |-- app.js             # Frontend JavaScript
|   |-- style.css          # Styles
|
|-- config/                # Configuration files
|   |-- default.json       # Default settings
|
|-- docs/                  # Documentation (you're here!)
|
|-- results/               # Where results are stored (created after first run)
```

## Optional: Global Installation

If you want to use the benchmark tool from anywhere:

```bash
# Install globally
npm install -g

# Now you can use it from any directory
lm-benchmark --help
```

## Platform-Specific Notes

### Windows
- **PowerShell**: You may need to run PowerShell as Administrator
- **Antivirus**: Some antivirus software might flag Node.js scripts - add an exception
- **Path**: Make sure Node.js is in your system PATH

### macOS
- **Permissions**: You might need to allow Node.js in Security & Privacy settings
- **Xcode Command Line Tools**: Install with `xcode-select --install` if needed

### Linux
- **Permissions**: You may need to use `sudo` for some operations
- **Dependencies**: Install build tools with `sudo apt-get install build-essential` (Ubuntu/Debian)

## Troubleshooting Installation Issues

### "node: command not found"
**Problem**: Node.js isn't installed or not in your PATH

**Solution**: 
1. Reinstall Node.js using the official installer
2. Restart your terminal/command prompt
3. Verify with `node --version`

### "npm: command not found"
**Problem**: npm wasn't installed with Node.js

**Solution**: 
1. Reinstall Node.js completely
2. On macOS/Linux: `brew reinstall node` or reinstall from official site

### "git: command not found"
**Problem**: Git isn't installed

**Solution**: 
- Windows: Download from https://git-scm.com/
- macOS: `brew install git`
- Linux: `sudo apt-get install git`

### "Error: EACCES: permission denied"
**Problem**: Permission issues during npm install

**Solution**: 
```bash
# Fix npm permissions (Linux/macOS)
sudo chown -R $(whoami) ~/.npm
sudo chown -R $(whoami) /usr/local/lib/node_modules

# Or use npx (works on all platforms)
npx npm install
```

### "LM Studio connection failed"
**Problem**: Can't connect to LM Studio

**Solution**:
1. Make sure LM Studio is running
2. Check that a model is loaded
3. Verify LM Studio is using the default port (1234)
4. Try: `npm run benchmark -- models --url http://localhost:1234/v1`

### "Port 3000 already in use"
**Problem**: Another application is using port 3000

**Solution**:
```bash
# Find what's using port 3000
lsof -ti:3000

# Kill the process (replace XXXX with the PID)
kill XXXX

# Or use a different port
PORT=3001 npm start
```

### Node.js Version Issues

**Problem**: Node.js version is too old

**Check your version**:
```bash
node --version
```

**Upgrade if needed**:
- Download the latest LTS from nodejs.org
- Or use a version manager like `nvm`:
  ```bash
  nvm install --lts
  nvm use --lts
  ```

## Next Steps

Congratulations! You've successfully installed the LM Studio Benchmark tool. Now you can:

1. **Run your first benchmark**: [Quick Start Guide](01-quick-start.md)
2. **Learn the CLI commands**: [CLI Usage Guide](04-cli-usage.md)
3. **Explore the web interface**: [Web UI Guide](05-web-ui.md)
4. **Customize settings**: [Configuration Guide](06-configuration.md)

## Still Having Trouble?

If you're still experiencing issues:

1. **Check the Troubleshooting Guide**: [Troubleshooting](11-troubleshooting.md)
2. **Visit GitHub Issues**: Create an issue with your error details
3. **Join the Community**: Ask for help in discussions

---

**Ready to start benchmarking?** Head over to the [Quick Start Guide](01-quick-start.md) to run your first benchmark!
