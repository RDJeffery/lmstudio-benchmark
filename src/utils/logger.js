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

    if (data && this.currentLevel >= this.levels.debug) {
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
    await this.info('Starting benchmark suite', {
      model: modelName,
      tests: testIds,
      timestamp: new Date().toISOString()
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
    await this.debug('Starting test', {
      test: testId,
      model: modelName
    });
  }

  async logTestEnd(testId, modelName, result, duration) {
    await this.debug('Test completed', {
      test: testId,
      model: modelName,
      duration: `${duration}ms`,
      score: result.score?.totalNormalized,
      hasError: !!result.error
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
    await this.error('Benchmark error', {
      message: error.message,
      stack: error.stack,
      context
    });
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
