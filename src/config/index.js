import { readFile } from 'fs/promises';
import path from 'path';

// Load configuration with sensible defaults and optional override path
export async function loadConfig(configPath) {
  // default config locations (two viable layouts)
  const defaultPathA = path.resolve(process.cwd(), 'config', 'default.json');
  const defaultPathB = path.resolve(process.cwd(), 'lmstudio-benchmark', 'config', 'default.json');
  // If an explicit path is provided, try it first
  if (configPath) {
    try {
      const data = await readFile(path.resolve(configPath), 'utf-8');
      const cfg = JSON.parse(data);
      return mergeDefaults(cfg);
    } catch (e) {
      console.warn(`Could not read config at ${path.resolve(configPath)}: ${e.message}`);
    }
  }
  // Fallback to defaults in common locations
  for (const p of [defaultPathA, defaultPathB]) {
    try {
      const data = await readFile(p, 'utf-8');
      const cfg = JSON.parse(data);
      return mergeDefaults(cfg);
    } catch {
      // try next
    }
  }
  // If nothing found, return fully default config
  return mergeDefaults({});
}

function mergeDefaults(cfg) {
  // Lightweight guard for essential sections
  const D = {
    api: { baseUrl: 'http://localhost:1234/v1', timeout: 120000 },
    model: { name: 'local-model', temperature: 0.7, maxTokens: 4096, topP: 0.95 },
    benchmark: { outputDir: './results', runParallel: false, parallelLimit: 3, tests: [] },
    scoring: { enabled: true, autoChecks: true },
    logging: { level: 'info', saveRaw: true }
  };
  return Object.assign({}, D, cfg);
}

export default loadConfig;
