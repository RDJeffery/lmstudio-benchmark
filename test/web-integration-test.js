#!/usr/bin/env node
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function testWebIntegration() {
  console.log('🌐 Testing Web UI Integration...\n');

  // Test 1: Start UI server
  console.log('1. Starting UI server...');
  const serverProcess = spawn('node', ['server.js'], {
    cwd: path.resolve(__dirname, '../ui-server'),
    stdio: ['pipe', 'pipe', 'pipe']
  });

  // Wait for server to start
  await new Promise(resolve => setTimeout(resolve, 3000));

  // Test 2: Check server health
  console.log('2. Checking server health...');
  try {
    const response = await fetch('http://localhost:3000/health');
    if (response.ok) {
      console.log('✅ Server is running and healthy');
    } else {
      console.log('❌ Server health check failed');
    }
  } catch (error) {
    console.log('❌ Cannot connect to server:', error.message);
  }

  // Test 3: Check API endpoints
  console.log('3. Testing API endpoints...');
  
  const endpoints = [
    '/api/results/summary',
    '/api/config',
    '/api/models'
  ];

  for (const endpoint of endpoints) {
    try {
      const response = await fetch(`http://localhost:3000${endpoint}`);
      if (response.ok) {
        console.log(`✅ ${endpoint} - OK`);
      } else {
        console.log(`❌ ${endpoint} - ${response.status}`);
      }
    } catch (error) {
      console.log(`❌ ${endpoint} - Error: ${error.message}`);
    }
  }

  // Test 4: Check static files
  console.log('4. Testing static file serving...');
  try {
    const response = await fetch('http://localhost:3000/dashboard3/index.html');
    if (response.ok) {
      console.log('✅ Dashboard UI is accessible');
    } else {
      console.log('❌ Dashboard UI not accessible');
    }
  } catch (error) {
    console.log('❌ Cannot access dashboard:', error.message);
  }

  // Test 5: Test benchmark execution API
  console.log('5. Testing benchmark execution API...');
  try {
    const response = await fetch('http://localhost:3000/api/benchmark/run', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: 'test-model',
        tests: 'media_dashboard',
        temperature: 0.7,
        parallel: false
      })
    });

    if (response.ok) {
      const result = await response.json();
      console.log('✅ Benchmark API responds correctly');
      console.log(`   Response: ${result.success ? 'Success' : 'Failed'}`);
    } else {
      console.log('❌ Benchmark API failed:', response.status);
    }
  } catch (error) {
    console.log('❌ Benchmark API error:', error.message);
  }

  // Cleanup
  console.log('\n6. Cleaning up...');
  serverProcess.kill();
  
  console.log('\n🎉 Web UI integration test completed!');
  console.log('\nTo use the web UI:');
  console.log('1. Start LM Studio with a model loaded');
  console.log('2. Run: cd ui-server && npm start');
  console.log('3. Open: http://localhost:3000/dashboard3/');
  console.log('4. Use the web interface to run benchmarks and view results');
}

testWebIntegration().catch(console.error);
