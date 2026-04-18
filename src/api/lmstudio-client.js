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

    const start = Date.now();
    try {
      const res = await fetch(this.baseUrl + '/chat/completions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
        signal: controller.signal
      });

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
      if (e.name === 'AbortError') {
        throw new Error(`Request timed out after ${this.timeout}ms`);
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
}
