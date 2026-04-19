import { readFile, readdir, writeFile } from 'fs/promises';
import path from 'path';

export class ReportViewer {
  constructor(resultsDir = './results') {
    this.resultsDir = path.resolve(resultsDir);
  }

  async generateReportHTML() {
    const models = await this.getAvailableModels();
    const modelData = await Promise.all(
      models.map(model => this.getModelData(model))
    );

    return `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>LM Studio Benchmark Results</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        :root {
            --primary: #2563eb;
            --secondary: #64748b;
            --success: #10b981;
            --warning: #f59e0b;
            --danger: #ef4444;
            --background: #f8fafc;
            --surface: #ffffff;
            --text: #1e293b;
            --border: #e2e8f0;
            --shadow: 0 1px 3px rgba(0,0,0,0.1);
            --shadow-lg: 0 10px 25px rgba(0,0,0,0.1);
        }
        
        body {
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
            background: var(--background);
            color: var(--text);
            line-height: 1.6;
        }
        
        .container {
            max-width: 1400px;
            margin: 0 auto;
            padding: 2rem;
        }
        
        header {
            background: var(--surface);
            border-radius: 12px;
            padding: 2rem;
            margin-bottom: 2rem;
            box-shadow: var(--shadow);
        }
        
        h1 {
            font-size: 2.5rem;
            font-weight: 700;
            color: var(--primary);
            margin-bottom: 0.5rem;
        }
        
        .subtitle {
            color: var(--secondary);
            font-size: 1.1rem;
        }
        
        .controls {
            background: var(--surface);
            border-radius: 12px;
            padding: 1.5rem;
            margin-bottom: 2rem;
            box-shadow: var(--shadow);
            display: flex;
            gap: 1rem;
            flex-wrap: wrap;
            align-items: center;
        }
        
        .control-group {
            display: flex;
            flex-direction: column;
            gap: 0.5rem;
        }
        
        label {
            font-weight: 600;
            color: var(--secondary);
            font-size: 0.9rem;
        }
        
        select, input {
            padding: 0.75rem;
            border: 2px solid var(--border);
            border-radius: 8px;
            font-size: 1rem;
            transition: all 0.2s;
        }
        
        select:focus, input:focus {
            outline: none;
            border-color: var(--primary);
            box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
        }
        
        .btn {
            padding: 0.75rem 1.5rem;
            background: var(--primary);
            color: white;
            border: none;
            border-radius: 8px;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.2s;
            align-self: flex-end;
        }
        
        .btn:hover {
            background: #1d4ed8;
            transform: translateY(-1px);
        }
        
        .models-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
            gap: 2rem;
            margin-bottom: 2rem;
        }
        
        .model-card {
            background: var(--surface);
            border-radius: 12px;
            padding: 1.5rem;
            box-shadow: var(--shadow);
            transition: transform 0.2s, box-shadow 0.2s;
        }
        
        .model-card:hover {
            transform: translateY(-2px);
            box-shadow: var(--shadow-lg);
        }
        
        .model-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            margin-bottom: 1rem;
        }
        
        .model-name {
            font-size: 1.25rem;
            font-weight: 700;
            color: var(--text);
        }
        
        .model-score {
            font-size: 2rem;
            font-weight: 700;
            color: var(--primary);
        }
        
        .test-results {
            display: grid;
            gap: 1rem;
        }
        
        .test-item {
            padding: 1rem;
            background: var(--background);
            border-radius: 8px;
            border-left: 4px solid var(--primary);
            cursor: pointer;
            transition: all 0.2s;
        }
        
        .test-item:hover {
            background: #f1f5f9;
            transform: translateX(4px);
        }
        
        .test-name {
            font-weight: 600;
            margin-bottom: 0.5rem;
        }
        
        .test-score {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        
        .score-bar {
            width: 100px;
            height: 8px;
            background: var(--border);
            border-radius: 4px;
            overflow: hidden;
            margin-left: 1rem;
        }
        
        .score-fill {
            height: 100%;
            background: linear-gradient(90deg, var(--danger), var(--warning), var(--success));
            transition: width 0.3s;
        }
        
        .comparison-view {
            background: var(--surface);
            border-radius: 12px;
            padding: 2rem;
            box-shadow: var(--shadow);
        }
        
        .comparison-table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 1rem;
        }
        
        .comparison-table th,
        .comparison-table td {
            padding: 1rem;
            text-align: left;
            border-bottom: 1px solid var(--border);
        }
        
        .comparison-table th {
            background: var(--background);
            font-weight: 600;
            color: var(--secondary);
        }
        
        .score-badge {
            display: inline-block;
            padding: 0.25rem 0.75rem;
            border-radius: 12px;
            font-weight: 600;
            font-size: 0.875rem;
        }
        
        .score-high {
            background: #dcfce7;
            color: #166534;
        }
        
        .score-medium {
            background: #fef3c7;
            color: #92400e;
        }
        
        .score-low {
            background: #fee2e2;
            color: #991b1b;
        }
        
        .modal {
            display: none;
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            z-index: 1000;
        }
        
        .modal-content {
            position: relative;
            background: var(--surface);
            margin: 2rem auto;
            padding: 2rem;
            width: 90%;
            max-width: 1200px;
            max-height: 90vh;
            border-radius: 12px;
            overflow-y: auto;
        }
        
        .close {
            position: absolute;
            top: 1rem;
            right: 1rem;
            font-size: 2rem;
            cursor: pointer;
            color: var(--secondary);
        }
        
        .close:hover {
            color: var(--text);
        }
        
        .preview-frame {
            width: 100%;
            height: 600px;
            border: 1px solid var(--border);
            border-radius: 8px;
        }
        
        @media (max-width: 768px) {
            .container {
                padding: 1rem;
            }
            
            .models-grid {
                grid-template-columns: 1fr;
            }
            
            .controls {
                flex-direction: column;
                align-items: stretch;
            }
            
            .btn {
                align-self: stretch;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <header>
            <h1>LM Studio Benchmark Results</h1>
            <p class="subtitle">Comprehensive analysis of local LLM performance</p>
        </header>
        
        <div class="controls">
            <div class="control-group">
                <label for="modelFilter">Filter by Model:</label>
                <select id="modelFilter">
                    <option value="">All Models</option>
                    ${models.map(model => `<option value="${model}">${model}</option>`).join('')}
                </select>
            </div>
            
            <div class="control-group">
                <label for="testFilter">Filter by Test:</label>
                <select id="testFilter">
                    <option value="">All Tests</option>
                    <option value="media_dashboard">Media Dashboard</option>
                    <option value="game">Browser Game</option>
                    <option value="blog">Blog Page</option>
                    <option value="fashion">Fashion Landing</option>
                    <option value="web_os">Web OS</option>
                </select>
            </div>
            
            <div class="control-group">
                <label for="sortBy">Sort By:</label>
                <select id="sortBy">
                    <option value="score">Overall Score</option>
                    <option value="model">Model Name</option>
                    <option value="test">Test Name</option>
                </select>
            </div>
            
            <button class="btn" onclick="toggleComparison()">Compare Models</button>
        </div>
        
        <div id="modelsView" class="models-grid">
            ${modelData.map(model => this.generateModelCard(model)).join('')}
        </div>
        
        <div id="comparisonView" class="comparison-view" style="display: none;">
            <h2>Model Comparison</h2>
            ${this.generateComparisonTable(modelData)}
        </div>
    </div>
    
    <div id="previewModal" class="modal">
        <div class="modal-content">
            <span class="close" onclick="closeModal()">&times;</span>
            <h2 id="modalTitle">Preview</h2>
            <iframe id="previewFrame" class="preview-frame"></iframe>
        </div>
    </div>
    
    <script>
        const modelData = ${JSON.stringify(modelData, null, 2)};
        
        function filterResults() {
            const modelFilter = document.getElementById('modelFilter').value;
            const testFilter = document.getElementById('testFilter').value;
            const sortBy = document.getElementById('sortBy').value;
            
            let filtered = modelData;
            
            if (modelFilter) {
                filtered = filtered.filter(model => model.name === modelFilter);
            }
            
            const modelsView = document.getElementById('modelsView');
            modelsView.innerHTML = filtered.map(model => generateModelCard(model)).join('');
        }
        
        function generateModelCard(model) {
            const totalScore = model.tests.reduce((sum, test) => sum + (test.score?.totalNormalized || 0), 0);
            const avgScore = model.tests.length > 0 ? (totalScore / model.tests.length).toFixed(1) : '0.0';
            
            return \`
                <div class="model-card">
                    <div class="model-header">
                        <div class="model-name">\${model.name}</div>
                        <div class="model-score">\${avgScore}</div>
                    </div>
                    <div class="test-results">
                        \${model.tests.map(test => \`
                            <div class="test-item" onclick="openPreview('\${model.name}', '\${test.id}', '\${test.name}')">
                                <div class="test-name">\${test.name}</div>
                                <div class="test-score">
                                    <span>\${test.score?.totalNormalized || '0.0'}/10</span>
                                    <div class="score-bar">
                                        <div class="score-fill" style="width: \${(test.score?.totalNormalized || 0) * 10}%"></div>
                                    </div>
                                </div>
                            </div>
                        \`).join('')}
                    </div>
                </div>
            \`;
        }
        
        function toggleComparison() {
            const modelsView = document.getElementById('modelsView');
            const comparisonView = document.getElementById('comparisonView');
            
            if (comparisonView.style.display === 'none') {
                modelsView.style.display = 'none';
                comparisonView.style.display = 'block';
            } else {
                modelsView.style.display = 'grid';
                comparisonView.style.display = 'none';
            }
        }
        
        function openPreview(modelName, testId, testName) {
            const modal = document.getElementById('previewModal');
            const modalTitle = document.getElementById('modalTitle');
            const previewFrame = document.getElementById('previewFrame');
            
            modalTitle.textContent = \`\${modelName} - \${testName}\`;
            previewFrame.src = \`../results/\${modelName}/\${testId}.html\`;
            
            modal.style.display = 'block';
        }
        
        function closeModal() {
            document.getElementById('previewModal').style.display = 'none';
        }
        
        // Event listeners
        document.getElementById('modelFilter').addEventListener('change', filterResults);
        document.getElementById('testFilter').addEventListener('change', filterResults);
        document.getElementById('sortBy').addEventListener('change', filterResults);
        
        // Close modal when clicking outside
        window.onclick = function(event) {
            const modal = document.getElementById('previewModal');
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        }
    </script>
</body>
</html>`;
  }

  generateModelCard(model) {
    const totalScore = model.tests.reduce((sum, test) => sum + (test.score?.totalNormalized || 0), 0);
    const avgScore = model.tests.length > 0 ? (totalScore / model.tests.length).toFixed(1) : '0.0';

    return `
        <div class="model-card">
            <div class="model-header">
                <div class="model-name">${model.name}</div>
                <div class="model-score">${avgScore}</div>
            </div>
            <div class="test-results">
                ${model.tests.map(test => `
                    <div class="test-item" onclick="openPreview('${model.name}', '${test.id}', '${test.name}')">
                        <div class="test-name">${test.name}</div>
                        <div class="test-score">
                            <span>${test.score?.totalNormalized || '0.0'}/10</span>
                            <div class="score-bar">
                                <div class="score-fill" style="width: ${(test.score?.totalNormalized || 0) * 10}%"></div>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
  }

  generateComparisonTable(modelData) {
    const allTests = ['media_dashboard', 'game', 'blog', 'fashion', 'web_os'];
    const testNames = {
      media_dashboard: 'Media Dashboard',
      game: 'Browser Game',
      blog: 'Blog Page',
      fashion: 'Fashion Landing',
      web_os: 'Web OS'
    };

    return `
        <table class="comparison-table">
            <thead>
                <tr>
                    <th>Model</th>
                    ${allTests.map(test => `<th>${testNames[test]}</th>`).join('')}
                    <th>Average</th>
                </tr>
            </thead>
            <tbody>
                ${modelData.map(model => {
                    const scores = allTests.map(testId => {
                        const test = model.tests.find(t => t.id === testId);
                        return test?.score?.totalNormalized || 0;
                    });
                    const average = scores.reduce((a, b) => a + b, 0) / scores.length;
                    
                    return `
                        <tr>
                            <td><strong>${model.name}</strong></td>
                            ${scores.map(score => `
                                <td>
                                    <span class="score-badge ${score >= 7 ? 'score-high' : score >= 4 ? 'score-medium' : 'score-low'}">
                                        ${score.toFixed(1)}
                                    </span>
                                </td>
                            `).join('')}
                            <td>
                                <span class="score-badge ${average >= 7 ? 'score-high' : average >= 4 ? 'score-medium' : 'score-low'}">
                                    ${average.toFixed(1)}
                                </span>
                            </td>
                        </tr>
                    `;
                }).join('')}
            </tbody>
        </table>
    `;
  }

  async getAvailableModels() {
    try {
      const models = [];
      await this.findModelDirectories(this.resultsDir, '', models);
      return models;
    } catch (error) {
      console.error('Error reading results directory:', error);
      return [];
    }
  }

  async findModelDirectories(dir, currentPath, models) {
    try {
      const entries = await readdir(dir, { withFileTypes: true });
      
      for (const entry of entries) {
        const fullPath = path.join(dir, entry.name);
        const relativePath = currentPath ? path.join(currentPath, entry.name) : entry.name;
        
        if (entry.isDirectory()) {
          // Check if this directory contains JSON files (indicating it's a model directory)
          const subEntries = await readdir(fullPath, { withFileTypes: true });
          const hasJsonFiles = subEntries.some(subEntry => 
            subEntry.isFile() && subEntry.name.endsWith('.json')
          );
          
          if (hasJsonFiles) {
            models.push(relativePath);
          } else {
            // Recursively search deeper
            await this.findModelDirectories(fullPath, relativePath, models);
          }
        }
      }
    } catch (error) {
      console.error(`Error reading directory ${dir}:`, error);
    }
  }

  async getModelData(modelName) {
    const modelPath = path.join(this.resultsDir, modelName);
    const tests = [];

    try {
      // Read score data from summary.json
      const summaryPath = path.join(this.resultsDir, 'summary.json');
      let summaryData = null;
      
      try {
        summaryData = JSON.parse(await readFile(summaryPath, 'utf-8'));
      } catch (error) {
        console.error(`Error reading summary.json:`, error);
      }

      // Get test files to determine which tests exist
      const entries = await readdir(modelPath);
      
      for (const entry of entries) {
        if (entry.endsWith('.json')) {
          const testId = entry.replace('.json', '');
          const jsonPath = path.join(modelPath, entry);
          
          try {
            const data = JSON.parse(await readFile(jsonPath, 'utf-8'));
            const promptData = await this.getPromptData(testId);
            
            // Get score from summary data if available, otherwise undefined
            let scoreData = null;
            if (summaryData && summaryData.tests && summaryData.tests[testId]) {
              scoreData = summaryData.tests[testId].score;
            }
            
            tests.push({
              id: testId,
              name: promptData?.name || testId,
              score: scoreData,
              duration: data.duration,
              error: data.error
            });
          } catch (error) {
            console.error(`Error reading ${jsonPath}:`, error);
          }
        }
      }
    } catch (error) {
      console.error(`Error reading model data for ${modelName}:`, error);
    }

    return { name: modelName, tests };
  }

  async getPromptData(testId) {
    const prompts = {
      media_dashboard: { name: 'Media Dashboard' },
      game: { name: 'Browser Game' },
      blog: { name: 'Blog Page' },
      fashion: { name: 'Fashion Landing' },
      web_os: { name: 'Web OS' }
    };
    
    return prompts[testId] || { name: testId };
  }

  async saveReport(outputPath = './results/report.html') {
    const html = await this.generateReportHTML();
    await writeFile(outputPath, html);
    return outputPath;
  }
}
