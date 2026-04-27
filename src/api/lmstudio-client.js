export class LMStudioClient {
  constructor(config = {}) {
    this.baseUrl = config.baseUrl || 'http://localhost:1234/v1';
    this.model = config.model || 'local-model';
    this.temperature = config.temperature ?? 0.7;
    this.maxTokens = config.maxTokens ?? 4096;
    this.timeout = config.timeout ?? 300000;
  }

  async chat(prompt, options = {}) {
    const messages = options.messages && options.messages.length ? options.messages : [{ role: 'user', content: prompt }];
    const model = options.model || this.model;
    const body = {
      model,
      messages,
      temperature: options.temperature ?? this.temperature,
      max_tokens: options.maxTokens ?? this.maxTokens,
      stream: false
    };

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    // Progressive timeout warnings
    const warningTimes = [60000, 120000, 180000]; // 1min, 2min, 3min
    const warningIntervals = warningTimes.map(warningTime => {
      return setTimeout(() => {
        console.log(`\x1b[33m[TIMEOUT WARNING] Request taking longer than ${warningTime/1000}s... (timeout: ${this.timeout/1000}s)\x1b[0m`);
      }, warningTime);
    });

    const start = Date.now();
    try {
      const res = await fetch(this.baseUrl + '/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal
      });

      // Clear all warning timeouts
      warningIntervals.forEach(clearTimeout);

      if (!res.ok) {
        const text = await res.text();
        throw new Error(`API Error ${res.status}: ${text}`);
      }

      const data = await res.json();
      const duration = Date.now() - start;

      return {
        response: data.choices?.[0]?.message?.content || '',
        usage: data.usage || {},
        duration,
        model: data.model || model
      };
    } catch (e) {
      // Clear all warning timeouts
      warningIntervals.forEach(clearTimeout);
      
      if (e.name === 'AbortError') {
        const actualDuration = Date.now() - start;
        throw new Error(`Request timed out after ${actualDuration}ms (timeout: ${this.timeout}ms). Consider increasing timeout with --timeout flag.`);
      }
      throw e;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  async isAvailable() {
    try {
      const r = await fetch(this.baseUrl + '/models');
      return r.ok;
    } catch {
      return false;
    }
  }

  async getModels() {
    try {
      const r = await fetch(this.baseUrl + '/models');
      if (!r.ok) return [];
      const data = await r.json();
      return data.data?.map(m => m.id) || [];
    } catch {
      return [];
    }
  }

  async loadModel(modelName) {
    try {
      const r = await fetch(this.baseUrl.replace('/v1', '/api/v1') + '/models/load', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: modelName })
      });

      if (!r.ok) {
        const error = await r.text();
        throw new Error(`Failed to load model: ${error}`);
      }

      const data = await r.json();
      return data;
    } catch (error) {
      throw new Error(`Model loading failed: ${error.message}`);
    }
  }

  async unloadModel(modelName) {
    try {
      const r = await fetch(this.baseUrl.replace('/v1', '/api/v1') + '/models/unload', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instance_id: modelName })
      });

      if (!r.ok) {
        const error = await r.text();
        throw new Error(`Failed to unload model: ${error}`);
      }

      const data = await r.json();
      return data;
    } catch (error) {
      throw new Error(`Model unloading failed: ${error.message}`);
    }
  }

  async isModelLoaded(modelName) {
    try {
      // Use the v1 API to check loaded instances
      const r = await fetch(this.baseUrl.replace('/v1', '/api/v1') + '/models');
      if (!r.ok) return false;
      
      const data = await r.json();
      const model = data.models?.find(m => m.key === modelName);
      return model?.loaded_instances?.length > 0 || false;
    } catch {
      return false;
    }
  }

  async getLoadedModels() {
    try {
      const r = await fetch(this.baseUrl.replace('/v1', '/api/v1') + '/models');
      if (!r.ok) return [];
      
      const data = await r.json();
      const loadedModels = [];
      
      for (const model of data.models || []) {
        if (model.loaded_instances?.length > 0) {
          loadedModels.push({
            name: model.key,
            type: model.type,
            instances: model.loaded_instances
          });
        }
      }
      
      return loadedModels;
    } catch {
      return [];
    }
  }
}
