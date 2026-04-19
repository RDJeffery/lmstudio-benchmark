import { LMStudioClient } from '../api/lmstudio-client.js';
import { getAllPrompts, getPrompt } from '../prompts/benchmark-prompts.js';
import { ensureDir, writeFile } from '../utils/fs.js';
import { saveResult } from '../storage/results-storage.js';
import path from 'path';
import { scoreHtmlResult } from '../scoring/score.js';
import { getLogger } from '../utils/logger.js';

export class BenchmarkRunner {
  constructor(config, client = null) {
    this.config = config;
    this.logger = getLogger();
    this.client = client || new LMStudioClient({
      baseUrl: config?.api?.baseUrl,
      model: config?.model?.name,
      temperature: config?.model?.temperature,
      maxTokens: config?.model?.maxTokens,
      timeout: config?.api?.timeout
    });
  }

  async runAllTests(selectedTestIds = null, retries = 2) {
    const prompts = getAllPrompts();
    const testIds = selectedTestIds ?? Object.keys(prompts);
    const results = {};
    const modelName = this.config?.model?.name || 'local-model';
    const startTime = Date.now();

    // Auto-load model if enabled and not already loaded
    let wasLoadedByBenchmark = false;
    if (this.config?.benchmark?.autoLoadModels !== false) {
      await this.logger.info(`Checking if model ${modelName} is loaded...`);
      const isLoaded = await this.client.isModelLoaded(modelName);
      
      if (!isLoaded) {
        await this.logger.info(`Loading model ${modelName}...`);
        try {
          const loadResult = await this.client.loadModel(modelName);
          await this.logger.info(`Model loaded successfully (${loadResult.load_time_seconds}s)`);
          wasLoadedByBenchmark = true;
        } catch (error) {
          await this.logger.error(`Failed to load model: ${error.message}`);
          throw new Error(`Auto-load failed for model ${modelName}: ${error.message}`);
        }
      } else {
        await this.logger.info(`Model ${modelName} is already loaded`);
      }
    }

    await this.logger.logBenchmarkStart(modelName, testIds);

    if (this.config?.benchmark?.runParallel) {
      // Parallel execution
      const parallelLimit = this.config?.benchmark?.parallelLimit || 3;
      await this.logger.info(`Running ${testIds.length} tests in parallel (limit: ${parallelLimit})`);
      
      for (let i = 0; i < testIds.length; i += parallelLimit) {
        const batch = testIds.slice(i, i + parallelLimit);
        const batchPromises = batch.map(async (id) => {
          const promptObj = getPrompt(id) || prompts[id];
          if (!promptObj) {
            return { id, error: 'Unknown test' };
          }

          let lastError;
          for (let attempt = 0; attempt <= retries; attempt++) {
            try {
              const res = await this.runTest(id, promptObj.prompt, promptObj);
              if (!res.error) {
                return res;
              }
              lastError = res.error;
            } catch (e) {
              lastError = e.message;
            }
            if (attempt < retries) {
              await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
            }
          }
          return { id, error: lastError || 'Max retries exceeded' };
        });

        const batchResults = await Promise.all(batchPromises);
        batchResults.forEach(result => {
          results[result.id] = result;
        });
      }
    } else {
      // Sequential execution (original behavior)
      for (const id of testIds) {
        const promptObj = getPrompt(id) || prompts[id];
        if (!promptObj) {
          results[id] = { id, error: 'Unknown test' };
          continue;
        }

        let lastError;
        for (let attempt = 0; attempt <= retries; attempt++) {
          try {
            const res = await this.runTest(id, promptObj.prompt, promptObj);
            if (!res.error) {
              results[id] = res;
              break;
            }
            lastError = res.error;
          } catch (e) {
            lastError = e.message;
          }
          if (attempt < retries) {
            await new Promise(r => setTimeout(r, 1000 * (attempt + 1)));
          }
        }
        if (!results[id]) {
          results[id] = { id, error: lastError || 'Max retries exceeded' };
        }
      }
    }

    if (this.config?.scoring?.enabled) {
      for (const id of Object.keys(results)) {
        const item = results[id];
        if (item && item.response) {
          try {
            const score = scoreHtmlResult(id, item.response);
            item.score = score;
            await this.logger.logScoringResult(id, score);
          } catch (error) {
            await this.logger.warn('Scoring failed', { testId: id, error: error.message });
          }
        }
      }
    }

    const totalDuration = Date.now() - startTime;
    await this.logger.logBenchmarkEnd(modelName, results, totalDuration);
    
    // Auto-unload model if enabled, was loaded by benchmark, and not keeping loaded
    if (wasLoadedByBenchmark && 
        this.config?.benchmark?.unloadAfterBenchmark !== false && 
        !this.config?.benchmark?.keepModelsLoaded) {
      await this.logger.info(`Unloading model ${modelName}...`);
      try {
        await this.client.unloadModel(modelName);
        await this.logger.info(`Model unloaded successfully`);
      } catch (error) {
        await this.logger.error(`Failed to unload model: ${error.message}`);
        // Don't throw error for unloading failure, just log it
      }
    }
    
    return results;
  }

  async runTest(id, promptText, promptObj) {
    const start = Date.now();
    const modelName = this.config?.model?.name || 'local-model';
    
    await this.logger.logTestStart(id, modelName);
    
    try {
      const response = await this.client.chat(promptText, {
        messages: [{ role: 'user', content: promptText }],
        temperature: this.config?.model?.temperature,
        maxTokens: this.config?.model?.maxTokens,
        model: modelName,
      });
      const duration = Date.now() - start;
      
      await this.logger.logApiCall('/chat/completions', {
        model: modelName,
        temperature: this.config?.model?.temperature,
        maxTokens: this.config?.model?.maxTokens
      }, response, duration);
      
      await this.logger.logRawResponse(id, modelName, response);
      
      // Save HTML output
      let htmlPath;
      try {
        const saved = await saveResult(modelName, id, response.response, response);
        htmlPath = saved.htmlPath;
      } catch (e) {
        await this.logger.error(`Failed to save HTML for ${id}`, { error: e.message });
      }

      const result = {
        id,
        prompt: promptText,
        model: modelName,
        response: response.response,
        duration,
        usage: response.usage || {},
        htmlPath
      };
      
      await this.logger.logTestEnd(id, modelName, result, duration);
      return result;
    } catch (e) {
      await this.logger.logError(e, { testId: id, model: modelName });
      return { id, prompt: promptText, model: modelName, error: e.message };
    }
  }
}
