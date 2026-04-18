# Configuration Guide

This guide covers all aspects of configuring the LM Studio Benchmark tool, from basic settings to advanced customization options.

## Configuration Overview

The benchmark tool uses a hierarchical configuration system:

1. **Default Configuration**: Built-in sensible defaults
2. **File Configuration**: `config/default.json` 
3. **Command Line Options**: Override file settings
4. **Environment Variables**: Additional overrides

## Configuration File Location

### Primary Location
```
config/default.json
```

### Alternative Locations (searched in order)
1. `./config/default.json` (project root)
2. `./lmstudio-benchmark/config/default.json` (nested structure)
3. Custom path specified with `--config` option

## Complete Configuration Structure

Here's the full configuration file with all options and explanations:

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

## Section-by-Section Guide

### API Configuration (`api`)

Controls connection to LM Studio.

#### `baseUrl`
- **Type**: String
- **Default**: `"http://localhost:1234/v1"`
- **Purpose**: LM Studio API endpoint
- **When to change**: If LM Studio runs on different port or host

**Examples**:
```json
"api": {
  "baseUrl": "http://localhost:8080/v1"  // Different port
}
```

```json
"api": {
  "baseUrl": "http://192.168.1.100:1234/v1"  // Remote LM Studio
}
```

#### `timeout`
- **Type**: Number (milliseconds)
- **Default**: `120000` (2 minutes)
- **Purpose**: Maximum time to wait for API responses
- **When to change**: For slow models or complex prompts

**Examples**:
```json
"api": {
  "timeout": 300000  // 5 minutes for large models
}
```

```json
"api": {
  "timeout": 60000   // 1 minute for fast models
}
```

### Model Configuration (`model`)

Controls how the model is called during benchmarks.

#### `name`
- **Type**: String
- **Default**: `"local-model"`
- **Purpose**: Default model to use
- **When to change**: When you have a preferred model

**Examples**:
```json
"model": {
  "name": "llama-3-8b-instruct"
}
```

```json
"model": {
  "name": "mistral-7b-instruct"
}
```

#### `temperature`
- **Type**: Number (0.0 - 2.0)
- **Default**: `0.7`
- **Purpose**: Controls response creativity
- **Guidelines**:
  - `0.0-0.3`: Conservative, predictable
  - `0.4-0.7`: Balanced (recommended)
  - `0.8-1.2`: Creative, varied
  - `1.3-2.0`: Highly creative

**Examples**:
```json
"model": {
  "temperature": 0.3  // More deterministic
}
```

```json
"model": {
  "temperature": 1.0  // More creative
}
```

#### `maxTokens`
- **Type**: Number
- **Default**: `4096`
- **Purpose**: Maximum response length
- **When to change**: For models with different token limits

**Examples**:
```json
"model": {
  "maxTokens": 8192  // For models with larger context
}
```

```json
"model": {
  "maxTokens": 2048  // For faster responses
}
```

#### `topP`
- **Type**: Number (0.0 - 1.0)
- **Default**: `0.95`
- **Purpose**: Nucleus sampling parameter
- **When to change**: For fine-tuning response diversity

**Examples**:
```json
"model": {
  "topP": 0.8  // More focused responses
}
```

### Benchmark Configuration (`benchmark`)

Controls test execution behavior.

#### `outputDir`
- **Type**: String
- **Default**: `"./results"`
- **Purpose**: Directory to store benchmark results
- **When to change**: To organize results differently

**Examples**:
```json
"benchmark": {
  "outputDir": "./benchmark-results"
}
```

```json
"benchmark": {
  "outputDir": "/Users/username/lm-benchmarks"
}
```

#### `runParallel`
- **Type**: Boolean
- **Default**: `false`
- **Purpose**: Enable parallel test execution
- **When to change**: For faster execution on powerful machines

**Examples**:
```json
"benchmark": {
  "runParallel": true  // Enable parallel execution
}
```

#### `parallelLimit`
- **Type**: Number
- **Default**: `3`
- **Purpose**: Maximum concurrent tests when parallel is enabled
- **When to change**: Based on your system capabilities

**Examples**:
```json
"benchmark": {
  "parallelLimit": 2  // Conservative parallel execution
}
```

```json
"benchmark": {
  "parallelLimit": 5  // Aggressive parallel execution
}
```

#### `tests`
- **Type**: Array of strings
- **Default**: All 5 tests
- **Purpose**: Default tests to run
- **When to change**: To focus on specific test types

**Available test IDs**:
- `"media_dashboard"` - Media management interface
- `"game"` - Browser game (Snake)
- `"blog"` - Blog/article page
- `"fashion"` - Fashion landing page
- `"web_os"` - Desktop simulation

**Examples**:
```json
"benchmark": {
  "tests": ["media_dashboard", "blog"]  // Content-focused tests
}
```

```json
"benchmark": {
  "tests": ["game", "web_os"]  // Interactive tests
}
```

### Scoring Configuration (`scoring`)

Controls how results are evaluated and scored.

#### `enabled`
- **Type**: Boolean
- **Default**: `true`
- **Purpose**: Enable automatic scoring
- **When to change**: If you want to score manually or disable scoring

**Examples**:
```json
"scoring": {
  "enabled": false  // Disable automatic scoring
}
```

#### `autoChecks`
- **Type**: Boolean
- **Default**: `true`
- **Purpose**: Enable automated feature detection
- **When to change**: For manual scoring customization

**Examples**:
```json
"scoring": {
  "autoChecks": false  // Disable automated checks
}
```

#### `detailedRubric`
- **Type**: Boolean
- **Default**: `true`
- **Purpose**: Use detailed 0-10 scoring rubric
- **When to change**: For simplified scoring

**Examples**:
```json
"scoring": {
  "detailedRubric": false  // Use simple scoring
}
```

### Logging Configuration (`logging`)

Controls logging behavior and output.

#### `level`
- **Type**: String
- **Default**: `"info"`
- **Purpose**: Logging verbosity level
- **Available levels**:
  - `"error"` - Only errors
  - `"warn"` - Errors and warnings
  - `"info"` - General information (default)
  - `"debug"` - Detailed debugging
  - `"trace"` - Maximum detail

**Examples**:
```json
"logging": {
  "level": "debug"  // More verbose logging
}
```

```json
"logging": {
  "level": "error"  // Minimal logging
}
```

#### `saveRaw`
- **Type**: Boolean
- **Default**: `true`
- **Purpose**: Save raw API responses to files
- **When to change**: To save disk space or for privacy

**Examples**:
```json
"logging": {
  "saveRaw": false  // Don't save raw responses
}
```

#### `logToFile`
- **Type**: Boolean
- **Default**: `true`
- **Purpose**: Write logs to files
- **When to change**: For console-only logging

**Examples**:
```json
"logging": {
  "logToFile": false  // Console logging only
}
```

## Configuration Examples by Use Case

### Development Setup
```json
{
  "api": {
    "baseUrl": "http://localhost:1234/v1",
    "timeout": 60000
  },
  "model": {
    "name": "llama-3-8b-instruct",
    "temperature": 0.7,
    "maxTokens": 4096,
    "topP": 0.95
  },
  "benchmark": {
    "outputDir": "./dev-results",
    "runParallel": false,
    "parallelLimit": 2,
    "tests": ["media_dashboard"]
  },
  "scoring": {
    "enabled": true,
    "autoChecks": true,
    "detailedRubric": true
  },
  "logging": {
    "level": "debug",
    "saveRaw": true,
    "logToFile": true
  }
}
```

### Production Benchmarking
```json
{
  "api": {
    "baseUrl": "http://localhost:1234/v1",
    "timeout": 300000
  },
  "model": {
    "name": "local-model",
    "temperature": 0.7,
    "maxTokens": 8192,
    "topP": 0.95
  },
  "benchmark": {
    "outputDir": "./production-results",
    "runParallel": true,
    "parallelLimit": 3,
    "tests": ["media_dashboard", "game", "blog", "fashion", "web_os"]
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

### Quick Testing
```json
{
  "api": {
    "baseUrl": "http://localhost:1234/v1",
    "timeout": 120000
  },
  "model": {
    "name": "local-model",
    "temperature": 0.5,
    "maxTokens": 2048,
    "topP": 0.9
  },
  "benchmark": {
    "outputDir": "./quick-results",
    "runParallel": false,
    "parallelLimit": 1,
    "tests": ["media_dashboard"]
  },
  "scoring": {
    "enabled": true,
    "autoChecks": false,
    "detailedRubric": false
  },
  "logging": {
    "level": "warn",
    "saveRaw": false,
    "logToFile": false
  }
}
```

### Research Configuration
```json
{
  "api": {
    "baseUrl": "http://localhost:1234/v1",
    "timeout": 600000
  },
  "model": {
    "name": "research-model",
    "temperature": 1.0,
    "maxTokens": 8192,
    "topP": 0.95
  },
  "benchmark": {
    "outputDir": "./research-data",
    "runParallel": false,
    "parallelLimit": 1,
    "tests": ["media_dashboard", "game", "blog", "fashion", "web_os"]
  },
  "scoring": {
    "enabled": true,
    "autoChecks": true,
    "detailedRubric": true
  },
  "logging": {
    "level": "trace",
    "saveRaw": true,
    "logToFile": true
  }
}
```

## Using Custom Configuration Files

### Method 1: Command Line Option
```bash
npm run benchmark -- run --config "./my-config.json"
```

### Method 2: Environment Variable
```bash
LM_BENCHMARK_CONFIG="./custom.json" npm run benchmark -- run
```

### Method 3: Copy and Modify Default
```bash
# Copy default config
cp config/default.json config/my-config.json

# Edit the copy
nano config/my-config.json

# Use it
npm run benchmark -- run --config "./config/my-config.json"
```

## Configuration Validation

The tool validates your configuration and provides helpful error messages:

### Common Validation Errors

**Invalid API URL**:
```
Error: Invalid baseUrl format. Expected: http://host:port/path
```

**Invalid Temperature**:
```
Error: Temperature must be between 0.0 and 2.0
```

**Invalid Test Names**:
```
Error: Unknown test 'invalid_test'. Available: media_dashboard, game, blog, fashion, web_os
```

**Invalid Logging Level**:
```
Error: Invalid log level 'invalid'. Available: error, warn, info, debug, trace
```

### Configuration Validation Tool

You can validate your configuration before running benchmarks:

```bash
# Validate default config
npm run benchmark -- --validate-config

# Validate custom config
npm run benchmark -- --validate-config --config "./my-config.json"
```

## Advanced Configuration Techniques

### Environment-Specific Configurations

Create different configs for different environments:

```bash
# Development
cp config/default.json config/dev.json

# Production  
cp config/default.json config/prod.json

# Testing
cp config/default.json config/test.json
```

Use with environment variables:
```bash
# Development
LM_BENCHMARK_CONFIG="./config/dev.json" npm run benchmark -- run

# Production
LM_BENCHMARK_CONFIG="./config/prod.json" npm run benchmark -- run
```

### Configuration Templates

Create templates for common scenarios:

#### `templates/fast.json`
```json
{
  "api": { "timeout": 60000 },
  "model": { "temperature": 0.3, "maxTokens": 2048 },
  "benchmark": { "runParallel": false, "tests": ["media_dashboard"] },
  "logging": { "level": "warn" }
}
```

#### `templates/comprehensive.json`
```json
{
  "api": { "timeout": 600000 },
  "model": { "temperature": 0.7, "maxTokens": 8192 },
  "benchmark": { "runParallel": true, "tests": ["media_dashboard", "game", "blog", "fashion", "web_os"] },
  "scoring": { "enabled": true, "autoChecks": true },
  "logging": { "level": "debug", "saveRaw": true }
}
```

Use templates:
```bash
npm run benchmark -- run --config "./templates/fast.json"
```

### Dynamic Configuration

You can modify configuration programmatically:

```javascript
// Example: Node.js script to generate config
const config = {
  api: { baseUrl: process.env.LM_STUDIO_URL || "http://localhost:1234/v1" },
  model: { 
    name: process.env.MODEL_NAME || "local-model",
    temperature: parseFloat(process.env.TEMPERATURE) || 0.7
  },
  benchmark: {
    outputDir: process.env.OUTPUT_DIR || "./results",
    tests: (process.env.TESTS || "").split(",")
  }
};

require('fs').writeFileSync('./config/dynamic.json', JSON.stringify(config, null, 2));
```

## Configuration Best Practices

### File Management

1. **Version Control**: Include `config/default.json` in git
2. **Backup**: Keep backup copies of important configurations
3. **Documentation**: Add comments to complex configurations
4. **Testing**: Validate configurations before use

### Performance Optimization

1. **Parallel Execution**: Enable on multi-core systems
2. **Timeout Settings**: Adjust based on model speed
3. **Token Limits**: Match to model capabilities
4. **Logging Level**: Use `warn` or `error` in production

### Security Considerations

1. **API URLs**: Avoid exposing internal URLs in configs
2. **Raw Responses**: Disable `saveRaw` for sensitive data
3. **Log Files**: Secure log files with sensitive information
4. **File Permissions**: Set appropriate permissions on config files

## Troubleshooting Configuration Issues

### "Configuration file not found"
**Solution**: Check file path and create config if missing

### "Invalid configuration format"
**Solution**: Validate JSON syntax using online validator

### "Configuration option not recognized"
**Solution**: Check spelling and reference this guide

### "Configuration override failed"
**Solution**: Check command-line syntax and environment variables

---

## Need Help?

- **Quick Reference**: Keep this guide for configuration options
- **CLI Usage**: [CLI Usage Guide](04-cli-usage.md) for command-line overrides
- **Troubleshooting**: [Troubleshooting Guide](11-troubleshooting.md) for common issues
- **Examples**: See use-case specific configurations above

---

**Ready to configure?** Start with the default configuration and modify as needed for your specific use case.
