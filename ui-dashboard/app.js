// Enhanced UI App: dynamic rendering for cross-model comparison with real-time execution
(async function() {
  let summary;
  try {
    const r = await fetch('/api/results/summary');
    if (r.ok) summary = await r.json();
  } catch (e) {
    console.error('Failed to fetch summary', e);
  }

  // Fetch available models from LM Studio
  let availableModels = [];
  try {
    const r = await fetch('/api/models');
    if (r.ok) availableModels = await r.json();
  } catch (e) {
    console.error('Failed to fetch models', e);
  }

  // Fetch current configuration
  let config = {};
  try {
    const r = await fetch('/api/config');
    if (r.ok) config = await r.json();
  } catch (e) {
    console.error('Failed to fetch config', e);
  }

  // Display available models and benchmark controls
  if (availableModels.length > 0 || Object.keys(config).length > 0) {
    const controlsDiv = document.createElement('div');
    controlsDiv.className = 'card';
    controlsDiv.innerHTML = `
      <h2>Benchmark Controls</h2>
      <div class="benchmark-controls">
        <div class="control-group">
          <label for="benchmarkModel">Model:</label>
          <select id="benchmarkModel">
            <option value="">Auto-select first available</option>
            ${availableModels.map(m => `<option value="${m.id}">${m.id}</option>`).join('')}
          </select>
        </div>
        
        <div class="control-group">
          <label for="benchmarkTests">Tests:</label>
          <select id="benchmarkTests" multiple>
            <option value="media_dashboard" selected>Media Dashboard</option>
            <option value="game" selected>Browser Game</option>
            <option value="blog" selected>Blog Page</option>
            <option value="fashion" selected>Fashion Landing</option>
            <option value="web_os" selected>Web OS</option>
          </select>
        </div>
        
        <div class="control-group">
          <label for="benchmarkTemp">Temperature:</label>
          <input type="range" id="benchmarkTemp" min="0" max="2" step="0.1" value="${config.model?.temperature || 0.7}">
          <span id="tempValue">${config.model?.temperature || 0.7}</span>
        </div>
        
        <div class="control-group">
          <label>
            <input type="checkbox" id="benchmarkParallel" ${config.benchmark?.runParallel ? 'checked' : ''}>
            Run in parallel
          </label>
        </div>
        
        <div class="control-group">
          <button id="runBenchmark" class="btn btn-primary">Run Benchmark</button>
          <button id="generateReport" class="btn">Generate Report</button>
        </div>
      </div>
      
      <div id="benchmarkStatus" class="benchmark-status" style="display: none;">
        <div class="status-header">
          <h3>Benchmark Status</h3>
          <button id="cancelBenchmark" class="btn btn-danger" style="display: none;">Cancel</button>
        </div>
        <div id="statusContent" class="status-content"></div>
      </div>
    `;
    document.querySelector('.container').insertBefore(controlsDiv, document.querySelector('#controls'));
    
    // Add event listeners
    setupBenchmarkControls();
  }

  function setupBenchmarkControls() {
    const tempSlider = document.getElementById('benchmarkTemp');
    const tempValue = document.getElementById('tempValue');
    
    tempSlider.addEventListener('input', () => {
      tempValue.textContent = tempSlider.value;
    });
    
    document.getElementById('runBenchmark').addEventListener('click', runBenchmark);
    document.getElementById('generateReport').addEventListener('click', generateReport);
  }
  
  async function runBenchmark() {
    const model = document.getElementById('benchmarkModel').value;
    const tests = Array.from(document.getElementById('benchmarkTests').selectedOptions)
      .map(opt => opt.value);
    const temperature = parseFloat(document.getElementById('benchmarkTemp').value);
    const parallel = document.getElementById('benchmarkParallel').checked;
    
    const statusDiv = document.getElementById('benchmarkStatus');
    const statusContent = document.getElementById('statusContent');
    const runBtn = document.getElementById('runBenchmark');
    
    // Show status
    statusDiv.style.display = 'block';
    runBtn.disabled = true;
    runBtn.textContent = 'Running...';
    
    statusContent.innerHTML = `
      <div class="status-item">
        <div class="status-spinner"></div>
        <span>Starting benchmark execution...</span>
      </div>
    `;
    
    try {
      const response = await fetch('/api/benchmark/run', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          model,
          tests: tests.join(','),
          temperature,
          parallel
        })
      });
      
      const result = await response.json();
      
      if (result.success) {
        statusContent.innerHTML = `
          <div class="status-item success">
            <span>✅ Benchmark completed successfully!</span>
          </div>
          <div class="status-output">
            <pre>${result.output}</pre>
          </div>
          <button class="btn" onclick="location.reload()">Refresh Results</button>
        `;
      } else {
        statusContent.innerHTML = `
          <div class="status-item error">
            <span>❌ Benchmark failed: ${result.error}</span>
          </div>
        `;
      }
    } catch (error) {
      statusContent.innerHTML = `
        <div class="status-item error">
          <span>❌ Error: ${error.message}</span>
        </div>
      `;
    } finally {
      runBtn.disabled = false;
      runBtn.textContent = 'Run Benchmark';
    }
  }
  
  async function generateReport() {
    const statusDiv = document.getElementById('benchmarkStatus');
    const statusContent = document.getElementById('statusContent');
    const reportBtn = document.getElementById('generateReport');
    
    statusDiv.style.display = 'block';
    reportBtn.disabled = true;
    reportBtn.textContent = 'Generating...';
    
    statusContent.innerHTML = `
      <div class="status-item">
        <div class="status-spinner"></div>
        <span>Generating HTML report...</span>
      </div>
    `;
    
    try {
      const response = await fetch('/api/benchmark/report', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({})
      });
      
      const result = await response.json();
      
      if (result.success) {
        statusContent.innerHTML = `
          <div class="status-item success">
            <span>✅ Report generated successfully!</span>
          </div>
          <div class="status-output">
            <pre>${result.output}</pre>
          </div>
          <a href="/results/report.html" target="_blank" class="btn">View Report</a>
        `;
      } else {
        statusContent.innerHTML = `
          <div class="status-item error">
            <span>❌ Report generation failed: ${result.error}</span>
          </div>
        `;
      }
    } catch (error) {
      statusContent.innerHTML = `
        <div class="status-item error">
          <span>❌ Error: ${error.message}</span>
        </div>
      `;
    } finally {
      reportBtn.disabled = false;
      reportBtn.textContent = 'Generate Report';
    }
  }
  if (summary && summary.models) {
    for (const m of summary.models) models.push(m);
  } else if (summary && summary.model && summary.tests) {
    models.push({ name: summary.model, tests: summary.tests });
  }

  const modelSel = document.getElementById('modelSelect');
  models.forEach((mm) => {
    const o = document.createElement('option');
    o.value = mm.name;
    o.textContent = mm.name;
    modelSel.appendChild(o);
  });

  function getTestIds() {
    const ids = new Set();
    models.forEach(m => {
      const tests = m.tests || {};
      Object.keys(tests).forEach(id => ids.add(id));
    });
    const order = ['media_dashboard','game','blog','fashion','web_os'];
    return Array.from(ids).sort((a,b)=> (order.indexOf(a) - order.indexOf(b)));
  }

  async function renderTable() {
    const table = document.getElementById('compareTable');
    const testIds = getTestIds();
    let header = '<thead><tr><th>Test</th>';
    models.forEach(m => header += `<th>${m.name}</th>`);
    header += '<th>Preview</th></tr></thead>';
    let body = '<tbody>';
    const displayName = (id) => {
      const map = {
        media_dashboard: 'Media Dashboard',
        game: 'Browser Game',
        blog: 'Blog Page',
        fashion: 'Fashion Landing Page',
        web_os: 'Web OS Simulation'
      };
      return map[id] || id;
    };
    
    testIds.forEach((tid) => {
      body += `<tr class="test-row"><td><strong>${displayName(tid)}</strong></td>`;
      models.forEach(m => {
        const t = (m.tests && m.tests[tid]) || null;
        if (t && t.error) {
          body += `<td class="error">❌ ${t.error}</td>`;
        } else if (t && t.score) {
          const normalizedScore = t.score.totalNormalized || 0;
          const maxScore = t.score.total || 0;
          const breakdown = `UI: ${t.score.UIQuality}/10<br>Func: ${t.score.Functionality}/10<br>Code: ${t.score.CodeStructure}/10<br>Resp: ${t.score.Responsiveness}/10<br>Cre: ${t.score.Creativity}/10`;
          body += `<td class="score" title="${breakdown}">${normalizedScore}/10 <span class="hint">(${(t.duration/1000).toFixed(1)}s)</span></td>`;
        } else {
          body += '<td class="empty">-</td>';
        }
      });
      body += `<td><button class="btn" data-id="${tid}">Preview</button></td></tr>`;
    });
    body += '</tbody>';
    table.innerHTML = header + body;

    table.querySelectorAll('button[data-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-id');
        const model = models.find(m => m.tests && m.tests[id]);
        const modelName = model?.name || models[0]?.name;
        if (modelName) {
          document.getElementById('previewFrame').src = `/api/results/${modelName}/${id}`;
        }
      });
    });
  }

  if (models.length > 0) {
    await renderTable();
  } else {
    document.getElementById('compare').innerHTML = `
      <h2>No Results Yet</h2>
      <p>Run benchmarks first: <code>node src/cli.js run</code></p>
      <p>Or specify a model: <code>node src/cli.js run --model "model-name"</code></p>
      <p>Use <code>node src/cli.js models</code> to list available models</p>
    `;
  }

  modelSel.addEventListener('change', async () => {
    await renderTable();
  });

  document.getElementById('export').addEventListener('click', async () => {
    const r = await fetch('/api/results/summary');
    const data = await r.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'benchmark-results.json';
    a.click();
    URL.revokeObjectURL(a.href);
  });

  document.getElementById('refresh').addEventListener('click', () => location.reload());
})();
