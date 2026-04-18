#!/usr/bin/env node
import { loadConfig } from '../src/config/index.js';
import { BENCHMARK_PROMPTS } from '../src/prompts/benchmark-prompts.js';
import { scoreHtmlResult } from '../src/scoring/score.js';
import { ReportViewer } from '../src/report/viewer.js';
import { initializeLogger } from '../src/utils/logger.js';

async function runBasicTests() {
  console.log('🧪 Running basic functionality tests...\n');

  // Test 1: Configuration loading
  console.log('1. Testing configuration loading...');
  try {
    const config = await loadConfig();
    console.log('✅ Configuration loaded successfully');
    console.log(`   - API URL: ${config.api.baseUrl}`);
    console.log(`   - Output dir: ${config.benchmark.outputDir}`);
    console.log(`   - Parallel execution: ${config.benchmark.runParallel}`);
  } catch (error) {
    console.log('❌ Configuration loading failed:', error.message);
  }

  // Test 2: Benchmark prompts
  console.log('\n2. Testing benchmark prompts...');
  try {
    const promptCount = Object.keys(BENCHMARK_PROMPTS).length;
    console.log(`✅ ${promptCount} benchmark prompts loaded`);
    Object.entries(BENCHMARK_PROMPTS).forEach(([id, prompt]) => {
      console.log(`   - ${id}: ${prompt.name}`);
    });
  } catch (error) {
    console.log('❌ Benchmark prompts loading failed:', error.message);
  }

  // Test 3: Scoring system
  console.log('\n3. Testing scoring system...');
  try {
    const testHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <style>
          body { font-family: Arial, sans-serif; }
          .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); }
        </style>
      </head>
      <body>
        <header>Test Header</header>
        <main>
          <section>
            <h1>Test Content</h1>
            <div class="grid">Grid Layout</div>
          </section>
        </main>
        <script>
          document.addEventListener('DOMContentLoaded', function() {
            console.log('Interactive content loaded');
          });
        </script>
      </body>
      </html>
    `;
    
    const score = scoreHtmlResult('media_dashboard', testHtml);
    console.log('✅ Scoring system working');
    console.log(`   - Total score: ${score.totalNormalized}/10`);
    console.log(`   - UI Quality: ${score.UIQuality}/10`);
    console.log(`   - Functionality: ${score.Functionality}/10`);
    console.log(`   - Code Structure: ${score.CodeStructure}/10`);
    console.log(`   - Responsiveness: ${score.Responsiveness}/10`);
    console.log(`   - Creativity: ${score.Creativity}/10`);
  } catch (error) {
    console.log('❌ Scoring system failed:', error.message);
  }

  // Test 4: Logger initialization
  console.log('\n4. Testing logger...');
  try {
    initializeLogger({ level: 'info', logToFile: false });
    console.log('✅ Logger initialized successfully');
  } catch (error) {
    console.log('❌ Logger initialization failed:', error.message);
  }

  // Test 5: Report viewer
  console.log('\n5. Testing report viewer...');
  try {
    const viewer = new ReportViewer('./results');
    console.log('✅ Report viewer initialized');
    
    // Test HTML generation (without actual data)
    const html = await viewer.generateReportHTML();
    if (html && html.includes('<!DOCTYPE html>')) {
      console.log('✅ HTML report generation working');
    } else {
      console.log('❌ HTML report generation failed');
    }
  } catch (error) {
    console.log('❌ Report viewer failed:', error.message);
  }

  console.log('\n🎉 Basic functionality tests completed!');
  console.log('\nTo run a full benchmark:');
  console.log('1. Start LM Studio with a model loaded');
  console.log('2. Run: npm run benchmark -- --models');
  console.log('3. Run: npm run benchmark -- --run');
  console.log('4. Run: npm run benchmark -- --report');
}

runBasicTests().catch(console.error);
