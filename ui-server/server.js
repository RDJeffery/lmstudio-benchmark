import express from 'express';
import { promises as fs, existsSync } from 'fs';
import path from 'path';
import morgan from 'morgan';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.LM_UI_PORT ? Number(process.env.LM_UI_PORT) : 3000;

// Determine project root and benchmark paths
const repoRoot = process.cwd();
const BENCHMARK_ROOT = path.resolve(repoRoot, '..', 'lmstudio-benchmark');
const RESULTS_ROOT_1 = path.resolve(BENCHMARK_ROOT, 'results');
const RESULTS_ROOT_2 = path.resolve(repoRoot, 'results');
const CONFIG_ROOT = path.resolve(BENCHMARK_ROOT, 'config');
// Determine best static dashboard root (relative to cwd) for Phase 1 UI synchronously
let STATIC_DASH_ROOT = null;
(() => {
  const candidates = [
    path.resolve(repoRoot, '..', 'ui', 'static-dashboard'),
    path.resolve(repoRoot, 'ui', 'static-dashboard'),
    path.resolve(repoRoot, 'lmstudio-benchmark', 'ui', 'static-dashboard')
  ];
  for (const c of candidates) {
    if (existsSync(c)) { STATIC_DASH_ROOT = c; break; }
  }
  if (!STATIC_DASH_ROOT) STATIC_DASH_ROOT = path.resolve(repoRoot, 'ui', 'static-dashboard');
})();

async function readSummary() {
  // try known locations first (flexible repo layouts)
  const candidates = [
    path.resolve(RESULTS_ROOT_1, 'summary.json'),
    path.resolve(RESULTS_ROOT_2, 'summary.json')
  ];
  for (const c of candidates) {
    try {
      const data = await fs.readFile(c, 'utf-8');
      return JSON.parse(data);
    } catch {
      // try next
    }
  }
  // Fallback to an empty model list to keep API available
  return { models: [] };
}

async function readAllResults() {
  // Read all model results from results directory
  const models = [];
  const resultsDir = existsSync(RESULTS_ROOT_1) ? RESULTS_ROOT_1 : RESULTS_ROOT_2;
  
  try {
    const modelDirs = await fs.readdir(resultsDir, { withFileTypes: true });
    
    for (const modelDir of modelDirs) {
      if (modelDir.isDirectory()) {
        const modelName = modelDir.name;
        const modelPath = path.join(resultsDir, modelName);
        const tests = {};
        
        try {
          const testFiles = await fs.readdir(modelPath);
          
          for (const testFile of testFiles) {
            if (testFile.endsWith('.json')) {
              const testId = testFile.replace('.json', '');
              const testPath = path.join(modelPath, testFile);
              
              try {
                const testData = JSON.parse(await fs.readFile(testPath, 'utf-8'));
                tests[testId] = testData;
              } catch (e) {
                console.error(`Error reading ${testPath}:`, e.message);
              }
            }
          }
          
          models.push({ name: modelName, tests });
        } catch (e) {
          console.error(`Error reading model directory ${modelPath}:`, e.message);
        }
      }
    }
  } catch (e) {
    console.error('Error reading results directory:', e.message);
  }
  
  return { models };
}

async function executeBenchmark(options = {}) {
  return new Promise((resolve, reject) => {
    const args = ['src/cli.js', 'run'];
    
    if (options.model) {
      args.push('--model', options.model);
    }
    
    if (options.tests) {
      args.push('--tests', options.tests);
    }
    
    if (options.parallel) {
      args.push('--parallel');
    }
    
    if (options.temperature) {
      args.push('--temperature', options.temperature.toString());
    }
    
    const child = spawn('node', args, {
      cwd: BENCHMARK_ROOT,
      stdio: ['pipe', 'pipe', 'pipe']
    });
    
    let stdout = '';
    let stderr = '';
    
    child.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    child.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        resolve({ stdout, stderr, code });
      } else {
        reject(new Error(`Benchmark failed with code ${code}: ${stderr}`));
      }
    });
    
    child.on('error', (error) => {
      reject(error);
    });
  });
}

async function generateReport(outputPath = null) {
  return new Promise((resolve, reject) => {
    const args = ['src/cli.js', 'report'];
    
    if (outputPath) {
      args.push('--output', outputPath);
    }
    
    const child = spawn('node', args, {
      cwd: BENCHMARK_ROOT,
      stdio: ['pipe', 'pipe', 'pipe']
    });
    
    let stdout = '';
    let stderr = '';
    
    child.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    child.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    child.on('close', (code) => {
      if (code === 0) {
        resolve({ stdout, stderr, code });
      } else {
        reject(new Error(`Report generation failed with code ${code}: ${stderr}`));
      }
    });
    
    child.on('error', (error) => {
      reject(error);
    });
  });
}

app.use(express.json({ limit: '10mb' }));
app.use(morgan('dev'));
// Synchronous static root discovery for Phase 1 UI (robust across layouts)
const staticCandidates = [
  path.resolve(repoRoot, '..', 'ui', 'static-dashboard'),
  path.resolve(repoRoot, 'ui', 'static-dashboard'),
  path.resolve(repoRoot, 'lmstudio-benchmark', 'ui', 'static-dashboard')
];
let staticRoot = null;
for (const c of staticCandidates) {
  if (existsSync(c)) { staticRoot = c; break; }
}
if (!staticRoot) staticRoot = path.resolve(repoRoot, 'lmstudio-benchmark', 'ui', 'static-dashboard');
app.use('/dashboard', express.static(staticRoot));
// Phase 3: serve the new dashboard (static) from ui-dashboard
const PHASE3_ROOT = path.resolve(repoRoot, '..', 'ui-dashboard');
app.use('/dashboard3', express.static(PHASE3_ROOT));
app.get('/api/results/summary', async (req, res) => {
  try {
    const data = await readAllResults();
    res.json(data);
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
});

app.post('/api/benchmark/run', async (req, res) => {
  try {
    const { model, tests, parallel, temperature } = req.body;
    
    // Validate input
    if (!tests || tests.length === 0) {
      return res.status(400).json({ 
        success: false, 
        error: 'No tests specified' 
      });
    }
    
    // Start benchmark execution with timeout
    const result = await Promise.race([
      executeBenchmark({ model, tests, parallel, temperature }),
      new Promise((_, reject) => 
        setTimeout(() => reject(new Error('Benchmark timeout after 10 minutes')), 600000)
      )
    ]);
    
    res.json({ 
      success: true, 
      message: 'Benchmark completed successfully',
      output: result.stdout 
    });
  } catch (error) {
    console.error('Benchmark execution error:', error);
    res.status(500).json({ 
      success: false, 
      error: error.message || 'Benchmark execution failed' 
    });
  }
});

app.post('/api/benchmark/report', async (req, res) => {
  try {
    const { outputPath } = req.body;
    
    const result = await generateReport(outputPath);
    
    res.json({ 
      success: true, 
      message: 'Report generated successfully',
      output: result.stdout 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});

app.get('/api/config', async (req, res) => {
  try {
    const configPath = path.resolve(CONFIG_ROOT, 'default.json');
    
    // Check if config exists
    try {
      await fs.access(configPath);
    } catch {
      // Return default config if file doesn't exist
      return res.json({
        api: { baseUrl: 'http://localhost:1234/v1', timeout: 120000 },
        model: { name: 'local-model', temperature: 0.7, maxTokens: 4096, topP: 0.95 },
        benchmark: { outputDir: './results', runParallel: false, parallelLimit: 3, tests: [] },
        scoring: { enabled: true, autoChecks: true, detailedRubric: true },
        logging: { level: 'info', saveRaw: true, logToFile: true }
      });
    }
    
    const configData = await fs.readFile(configPath, 'utf-8');
    res.json(JSON.parse(configData));
  } catch (e) {
    console.error('Config read error:', e);
    res.status(500).json({ error: e.message });
  }
});

app.put('/api/config', async (req, res) => {
  try {
    const configData = req.body;
    const configPath = path.resolve(CONFIG_ROOT, 'default.json');
    
    await fs.writeFile(configPath, JSON.stringify(configData, null, 2));
    
    res.json({ 
      success: true, 
      message: 'Configuration updated successfully' 
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      error: error.message 
    });
  }
});
app.get('/health', (req, res) => {
  res.json({ status: 'ok', port: PORT, root: repoRoot });
});

app.get('/api/models', async (req, res) => {
  try {
    const r = await fetch('http://localhost:1234/v1/models');
    if (r.ok) {
      const data = await r.json();
      res.json(data.data?.map(m => ({ id: m.id, name: m.id })) || []);
    } else {
      res.json([]);
    }
  } catch {
    res.json([]);
  }
});

app.get('/api/results/:model/:test', (req, res) => {
  const { model, test } = req.params;
  const file = path.resolve(RESULTS_ROOT_1, model, `${test}.html`);
  res.sendFile(file, (err) => {
    if (err) {
      const file2 = path.resolve(RESULTS_ROOT_2, model, `${test}.html`);
      res.sendFile(file2, (err2) => {
        if (err2) res.status(404).send('Not found');
      });
    }
  });
});

// Serve generated reports
app.get('/results/report.html', (req, res) => {
  const reportPath1 = path.resolve(RESULTS_ROOT_1, 'report.html');
  const reportPath2 = path.resolve(RESULTS_ROOT_2, 'report.html');
  
  res.sendFile(reportPath1, (err) => {
    if (err) {
      res.sendFile(reportPath2, (err2) => {
        if (err2) res.status(404).send('Report not found. Generate a report first.');
      });
    }
  });
});

app.get('/results/comparison.html', (req, res) => {
  const reportPath1 = path.resolve(RESULTS_ROOT_1, 'comparison.html');
  const reportPath2 = path.resolve(RESULTS_ROOT_2, 'comparison.html');
  
  res.sendFile(reportPath1, (err) => {
    if (err) {
      res.sendFile(reportPath2, (err2) => {
        if (err2) res.status(404).send('Comparison report not found. Generate a comparison first.');
      });
    }
  });
});

app.get('/', (req, res) => {
  res.redirect('/dashboard/index.html');
});

app.listen(PORT, () => {
  console.log(`LM Studio Benchmark UI server running at http://localhost:${PORT}/`);
});
