#!/usr/bin/env node
import { Command } from 'commander';
import { loadConfig } from './config/index.js';
import { BenchmarkRunner } from './runner/benchmark-runner.js';
import { LMStudioClient } from './api/lmstudio-client.js';
import { ReportViewer } from './report/viewer.js';
import { initializeLogger } from './utils/logger.js';
import path from 'path';
import { writeFile } from './utils/fs.js';

const program = new Command();

program.name('lm-benchmark').description('Local LLM benchmarking against LM Studio OpenAI-compatible API');

// List available models
program
  .command('models')
  .description('List available models from LM Studio')
  .option('-u, --url <url>', 'LM Studio API URL (overrides config)')
  .action(async (opts) => {
    const cfg = await loadConfig();
    const baseUrl = opts.url || cfg.api.baseUrl;
    const client = new LMStudioClient({ baseUrl });
    console.log('Fetching models from LM Studio...\n');
    try {
      const models = await client.getModels();
      if (models.length === 0) {
        console.log('No models found. Ensure LM Studio is running with a model loaded.');
      } else {
        console.log('Available models:\n');
        models.forEach((m, i) => console.log(`  ${i + 1}. ${m}`));
        console.log('\nUse --model <name> with run command to select a model.');
      }
    } catch (e) {
      console.error('Error:', e.message);
    }
  });

program
  .command('run')
  .description('Run benchmark suite')
  .option('-m, --model <model>', 'Model name (use "models" command to list)')
  .option('-t, --temperature <n>', 'Temperature', parseFloat, 0.7)
  .option('-o, --output <dir>', 'Output dir', './results')
  .option('-s, --tests <ids>', 'Comma-separated test IDs')
  .option('--timeout <ms>', 'Timeout per test (ms)', parseInt, 300000)
  .option('--retries <n>', 'Retries for failed tests', parseInt, 2)
  .option('--list-models', 'List available models before running', false)
  .option('--auto-load', 'Automatically load model if not loaded (default: true)')
  .option('--no-auto-load', 'Disable automatic model loading')
  .option('--keep-loaded', 'Keep model loaded after benchmark completes')
  .option('--unload-after', 'Unload model after benchmark completes (default: true)')
  .option('--no-unload-after', 'Keep model loaded after benchmark completes')
  .action(async (opts) => {
    const cfg = await loadConfig();
    
    // Initialize logger
    initializeLogger(cfg.logging);
    
    cfg.model.name = opts.model || cfg.model.name;
    cfg.model.temperature = opts.temperature ?? cfg.model.temperature;
    cfg.benchmark.outputDir = opts.output || cfg.benchmark.outputDir;
    cfg.api.timeout = opts.timeout || cfg.api.timeout;
    
    // Handle model management options
    cfg.benchmark.autoLoadModels = opts.autoLoad !== false;
    cfg.benchmark.unloadAfterBenchmark = opts.unloadAfter !== false;
    cfg.benchmark.keepModelsLoaded = opts.keepLoaded || false;

    const client = new LMStudioClient({
      baseUrl: cfg.api.baseUrl,
      model: cfg.model.name,
      temperature: cfg.model.temperature,
      maxTokens: cfg.model.maxTokens,
      timeout: cfg.api.timeout
    });

    // Check connection
    const available = await client.isAvailable();
    if (!available) {
      console.error('Cannot connect to LM Studio at', cfg.api.baseUrl);
      process.exit(1);
    }

    // List models if requested
    if (opts.listModels || !opts.model) {
      const models = await client.getModels();
      if (models.length > 0) {
        console.log('\nAvailable models:');
        models.forEach((m, i) => console.log(`  ${i + 1}. ${m}`));
        if (!opts.model) {
          console.log(`\nUsing: ${models[0]}`);
          cfg.model.name = models[0];
        }
      }
    }

    console.log(`\nRunning: ${cfg.model.name}`);
    const runner = new BenchmarkRunner(cfg, client);
    const testIds = opts.tests ? opts.tests.split(',').map(s => s.trim()) : null;
    const results = await runner.runAllTests(testIds, opts.retries);

    const summaryPath = path.resolve(cfg.benchmark.outputDir, 'summary.json');
    await writeFile(summaryPath, JSON.stringify({ model: cfg.model.name, tests: results }, null, 2));

    const successCount = Object.values(results).filter(r => !r.error).length;
    const failCount = Object.values(results).filter(r => r.error).length;
    console.log(`\nComplete: ${successCount} passed, ${failCount} failed`);
    console.log(`Summary: ${summaryPath}`);

    if (failCount > 0) {
      console.log('\nFailed tests:');
      Object.entries(results).filter(([_, r]) => r.error).forEach(([id, r]) => {
        console.log(`  - ${id}: ${r.error}`);
      });
    }
  });

program
  .command('report')
  .description('Generate HTML report viewer for benchmark results')
  .option('-o, --output <path>', 'Output path for report HTML', './results/report.html')
  .option('-d, --dir <path>', 'Results directory', './results')
  .action(async (opts) => {
    // Initialize logger with default config for report generation
    initializeLogger({ level: 'info', logToFile: false });
    
    console.log('Generating HTML report viewer...');
    try {
      const viewer = new ReportViewer(opts.dir);
      const reportPath = await viewer.saveReport(opts.output);
      console.log(`\nReport generated: ${reportPath}`);
      console.log('Open the file in your browser to view results.');
    } catch (e) {
      console.error('Error generating report:', e.message);
    }
  });

program
  .command('compare')
  .description('Compare benchmark results between multiple models')
  .option('-m, --models <models>', 'Comma-separated list of model names')
  .option('-d, --dir <path>', 'Results directory', './results')
  .action(async (opts) => {
    // Initialize logger with default config for comparison
    initializeLogger({ level: 'info', logToFile: false });
    
    console.log('Comparing model results...');
    try {
      const viewer = new ReportViewer(opts.dir);
      const models = opts.models ? opts.models.split(',').map(s => s.trim()) : await viewer.getAvailableModels();
      
      if (models.length === 0) {
        console.log('No models found in results directory.');
        return;
      }
      
      console.log('\nModel Comparison:');
      console.log('==================');
      
      const modelData = await Promise.all(
        models.map(model => viewer.getModelData(model))
      );
      
      const allTests = ['media_dashboard', 'game', 'blog', 'fashion', 'web_os'];
      const testNames = {
        media_dashboard: 'Media Dashboard',
        game: 'Browser Game',
        blog: 'Blog Page',
        fashion: 'Fashion Landing',
        web_os: 'Web OS'
      };
      
      console.log('Model\t' + allTests.map(test => testNames[test].substring(0, 8)).join('\t') + '\tAverage');
      console.log('-'.repeat(80));
      
      modelData.forEach(model => {
        const scores = allTests.map(testId => {
          const test = model.tests.find(t => t.id === testId);
          return test?.score?.totalNormalized || 0;
        });
        const average = scores.reduce((a, b) => a + b, 0) / scores.length;
        
        console.log(model.name + '\t' + scores.map(s => s.toFixed(1)).join('\t') + '\t' + average.toFixed(1));
      });
      
      // Generate comparison report
      const reportPath = await viewer.saveReport('./results/comparison.html');
      console.log(`\nDetailed comparison report: ${reportPath}`);
      
    } catch (e) {
      console.error('Error comparing models:', e.message);
    }
  });

// Model management commands
program
  .command('load <model>')
  .description('Load a model into memory')
  .action(async (modelName) => {
    try {
      const cfg = await loadConfig();
      const client = new LMStudioClient({
        baseUrl: cfg.api.baseUrl,
        timeout: cfg.api.timeout
      });

      console.log(`Loading model: ${modelName}`);
      const result = await client.loadModel(modelName);
      console.log(`Model loaded successfully (${result.load_time_seconds}s)`);
    } catch (e) {
      console.error('Error loading model:', e.message);
    }
  });

program
  .command('unload <model>')
  .description('Unload a model from memory')
  .action(async (modelName) => {
    try {
      const cfg = await loadConfig();
      const client = new LMStudioClient({
        baseUrl: cfg.api.baseUrl,
        timeout: cfg.api.timeout
      });

      console.log(`Unloading model: ${modelName}`);
      await client.unloadModel(modelName);
      console.log('Model unloaded successfully');
    } catch (e) {
      console.error('Error unloading model:', e.message);
    }
  });

program
  .command('loaded')
  .description('List currently loaded models')
  .action(async () => {
    try {
      const cfg = await loadConfig();
      const client = new LMStudioClient({
        baseUrl: cfg.api.baseUrl,
        timeout: cfg.api.timeout
      });

      const loadedModels = await client.getLoadedModels();
      
      if (loadedModels.length === 0) {
        console.log('No models are currently loaded.');
        return;
      }

      console.log('Currently loaded models:');
      loadedModels.forEach(model => {
        console.log(`- ${model.name} (${model.type})`);
        if (model.instances.length > 1) {
          console.log(`  Instances: ${model.instances.length}`);
        }
      });
    } catch (e) {
      console.error('Error checking loaded models:', e.message);
    }
  });

program
  .command('status <model>')
  .description('Check if a model is loaded')
  .action(async (modelName) => {
    try {
      const cfg = await loadConfig();
      const client = new LMStudioClient({
        baseUrl: cfg.api.baseUrl,
        timeout: cfg.api.timeout
      });

      const isLoaded = await client.isModelLoaded(modelName);
      console.log(`${modelName}: ${isLoaded ? 'LOADED' : 'NOT LOADED'}`);
    } catch (e) {
      console.error('Error checking model status:', e.message);
    }
  });

program.parse(process.argv);
