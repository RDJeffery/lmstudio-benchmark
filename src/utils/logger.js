import { writeFile, appendFile } from 'fs/promises';
import path from 'path';

export class Logger {
  constructor(config = {}) {
    this.level = config.level || 'info';
    this.logToFile = config.logToFile || false;
    this.logDir = config.logDir || './logs';
    this.saveRaw = config.saveRaw || false;
    this.levels = {
      error: 0,
      warn: 1,
      info: 2,
      debug: 3,
      trace: 4
    };
    this.currentLevel = this.levels[this.level] || this.levels.info;
  }

  getSystemResources() {
    if (typeof process !== 'undefined' && process.memoryUsage) {
      const usage = process.memoryUsage();
      return {
        rss: Math.round(usage.rss / 1024 / 1024) + 'MB',
        heapTotal: Math.round(usage.heapTotal / 1024 / 1024) + 'MB',
        heapUsed: Math.round(usage.heapUsed / 1024 / 1024) + 'MB',
        external: Math.round(usage.external / 1024 / 1024) + 'MB'
      };
    }
    return null;
  }

  async log(level, message, data = null) {
    if (this.levels[level] > this.currentLevel) {
      return;
    }

    const timestamp = new Date().toISOString();
    const logEntry = {
      timestamp,
      level: level.toUpperCase(),
      message,
      ...(data && { data })
    };

    // Console output with colors
    const colorMap = {
      error: '\x1b[31m',    // Red
      warn: '\x1b[33m',     // Yellow
      info: '\x1b[36m',     // Cyan
      debug: '\x1b[35m',    // Magenta
      trace: '\x1b[37m'     // White
    };
    const reset = '\x1b[0m';
    
    const consoleMessage = `${colorMap[level]}[${timestamp}] ${level.toUpperCase()}: ${message}${reset}`;
    console.log(consoleMessage);

    // Enhanced error display for errors
    if (level === 'error' && data && data.context) {
      console.log(`${colorMap.error}├─ Error Type: ${data.context.errorType || 'Unknown'}${reset}`);
      console.log(`${colorMap.error}├─ Suggestion: ${data.context.suggestion || 'No suggestion available'}${reset}`);
      if (data.context.testId) {
        console.log(`${colorMap.error}├─ Test ID: ${data.context.testId}${reset}`);
      }
      if (data.context.model) {
        console.log(`${colorMap.error}├─ Model: ${data.context.model}${reset}`);
      }
      console.log(`${colorMap.error}└─ Message: ${data.message}${reset}`);
    }

    if (data && this.currentLevel >= this.levels.debug && level !== 'error') {
      console.log(JSON.stringify(data, null, 2));
    }

    // File logging
    if (this.logToFile) {
      await this.writeToLogFile(logEntry);
    }
  }

  async writeToLogFile(logEntry) {
    try {
      const logFileName = `benchmark-${new Date().toISOString().split('T')[0]}.log`;
      const logFilePath = path.resolve(this.logDir, logFileName);
      
      // Ensure log directory exists
      const fs = await import('fs/promises');
      try {
        await fs.mkdir(path.dirname(logFilePath), { recursive: true });
      } catch (e) {
        // Directory might already exist
      }

      const logLine = JSON.stringify(logEntry) + '\n';
      await appendFile(logFilePath, logLine);
    } catch (error) {
      console.error('Failed to write to log file:', error.message);
    }
  }

  async error(message, data = null) {
    await this.log('error', message, data);
  }

  async warn(message, data = null) {
    await this.log('warn', message, data);
  }

  async info(message, data = null) {
    await this.log('info', message, data);
  }

  async debug(message, data = null) {
    await this.log('debug', message, data);
  }

  async trace(message, data = null) {
    await this.log('trace', message, data);
  }

  // Benchmark-specific logging methods
  async logBenchmarkStart(modelName, testIds) {
    const resources = this.getSystemResources();
    await this.info('Starting benchmark suite', {
      model: modelName,
      tests: testIds,
      timestamp: new Date().toISOString(),
      systemResources: resources
    });
  }

  async logBenchmarkEnd(modelName, results, duration) {
    const successCount = Object.values(results).filter(r => !r.error).length;
    const failCount = Object.values(results).filter(r => r.error).length;
    
    await this.info('Benchmark suite completed', {
      model: modelName,
      duration: `${duration}ms`,
      successCount,
      failCount,
      averageScore: this.calculateAverageScore(results)
    });
  }

  async logTestStart(testId, modelName) {
    const resources = this.getSystemResources();
    await this.debug('Starting test', {
      test: testId,
      model: modelName,
      systemResources: resources
    });
  }

  async logTestEnd(testId, modelName, result, duration) {
    const resources = this.getSystemResources();
    await this.debug('Test completed', {
      test: testId,
      model: modelName,
      duration: `${duration}ms`,
      score: result.score?.totalNormalized,
      hasError: !!result.error,
      responseLength: result.response ? result.response.length : 0,
      systemResources: resources
    });
  }

  async logApiCall(endpoint, payload, response, duration) {
    await this.trace('API call', {
      endpoint,
      payloadSize: JSON.stringify(payload).length,
      responseSize: response ? JSON.stringify(response).length : 0,
      duration: `${duration}ms`,
      success: !!response
    });
  }

  async logScoringResult(testId, score) {
    await this.debug('Scoring completed', {
      test: testId,
      totalScore: score.totalNormalized,
      breakdown: {
        UIQuality: score.UIQuality,
        Functionality: score.Functionality,
        CodeStructure: score.CodeStructure,
        Responsiveness: score.Responsiveness,
        Creativity: score.Creativity
      }
    });
  }

  async logError(error, context = {}) {
    const errorType = this.categorizeError(error);
    const enhancedContext = {
      ...context,
      errorType,
      timestamp: new Date().toISOString(),
      suggestion: this.getErrorSuggestion(errorType, error, context)
    };
    
    await this.error('Benchmark error', {
      message: error.message,
      stack: error.stack,
      context: enhancedContext
    });
  }

  categorizeError(error) {
    const message = error.message.toLowerCase();
    
    if (message.includes('timeout') || message.includes('timed out')) {
      return 'TIMEOUT';
    }
    if (message.includes('fetch') || message.includes('network') || message.includes('econnrefused')) {
      return 'NETWORK';
    }
    if (message.includes('memory') || message.includes('heap') || message.includes('out of memory')) {
      return 'MEMORY';
    }
    if (message.includes('api error') || message.includes('status')) {
      return 'API_ERROR';
    }
    if (message.includes('model') && message.includes('not found')) {
      return 'MODEL_NOT_FOUND';
    }
    if (message.includes('model') && (message.includes('load') || message.includes('unload'))) {
      return 'MODEL_MANAGEMENT';
    }
    
    return 'UNKNOWN';
  }

  getErrorSuggestion(errorType, error, context) {
    const suggestions = {
      'TIMEOUT': 'Increase timeout with --timeout flag or reduce model size',
      'NETWORK': 'Check LM Studio is running and API is accessible',
      'MEMORY': 'Reduce maxTokens or use a smaller model',
      'API_ERROR': 'Verify model compatibility and API configuration',
      'MODEL_NOT_FOUND': 'Check model name and availability in LM Studio',
      'MODEL_MANAGEMENT': 'Ensure model is properly loaded and not corrupted',
      'UNKNOWN': 'Check logs for more details and try with simpler configuration'
    };
    
    return suggestions[errorType] || suggestions['UNKNOWN'];
  }

  calculateAverageScore(results) {
    const scores = Object.values(results)
      .filter(r => r.score && r.score.totalNormalized)
      .map(r => r.score.totalNormalized);
    
    if (scores.length === 0) return 0;
    
    const average = scores.reduce((a, b) => a + b, 0) / scores.length;
    return Math.round(average * 10) / 10;
  }

  // Performance metrics
  async logPerformanceMetrics(metrics) {
    await this.info('Performance metrics', metrics);
  }

  // Model comparison logging
  async logModelComparison(models, comparisonResults) {
    await this.info('Model comparison completed', {
      models,
      winner: comparisonResults.winner,
      averageScores: comparisonResults.averageScores
    });
  }

  // Raw response logging (for debugging)
  async logRawResponse(testId, modelName, response) {
    if (this.saveRaw) {
      const rawDir = path.resolve(this.logDir, 'raw-responses');
      const fs = await import('fs/promises');
      
      try {
        await fs.mkdir(rawDir, { recursive: true });
        const fileName = `${modelName}-${testId}-${Date.now()}.json`;
        const filePath = path.join(rawDir, fileName);
        
        await writeFile(filePath, JSON.stringify({
          timestamp: new Date().toISOString(),
          model: modelName,
          test: testId,
          response
        }, null, 2));
        
        await this.debug('Raw response saved', { filePath });
      } catch (error) {
        await this.warn('Failed to save raw response', { error: error.message });
      }
    }
  }
}

// Global logger instance
let globalLogger = null;

export function initializeLogger(config) {
  globalLogger = new Logger(config);
  return globalLogger;
}

export function getLogger() {
  if (!globalLogger) {
    globalLogger = new Logger();
  }
  return globalLogger;
}
