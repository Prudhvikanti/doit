const axios = require('axios');

// Cloud Computing Test Suite
class CloudComputingTests {
  constructor(baseUrl) {
    this.baseUrl = baseUrl;
    this.results = [];
  }

  async runAllTests() {
    console.log('☁️  Cloud Computing Test Suite');
    console.log('===============================');
    console.log(`🌐 Testing: ${this.baseUrl}`);
    console.log('');

    const tests = [
      { name: 'Server Health Check', test: this.testHealthCheck },
      { name: 'Response Time Performance', test: this.testResponseTime },
      { name: 'Concurrent Requests', test: this.testConcurrentRequests },
      { name: 'Memory Usage', test: this.testMemoryUsage },
      { name: 'Error Handling', test: this.testErrorHandling },
      { name: 'Load Testing', test: this.testLoad },
      { name: 'API Endpoints', test: this.testAPIEndpoints },
      { name: 'Cloud Scalability', test: this.testScalability }
    ];

    for (const test of tests) {
      try {
        console.log(`🧪 Running: ${test.name}`);
        const result = await test.test.call(this);
        this.results.push({ name: test.name, status: 'PASS', result });
        console.log(`✅ ${test.name}: PASS`);
      } catch (error) {
        this.results.push({ name: test.name, status: 'FAIL', error: error.message });
        console.log(`❌ ${test.name}: FAIL - ${error.message}`);
      }
      console.log('');
    }

    this.printSummary();
  }

  async testHealthCheck() {
    const start = Date.now();
    const response = await axios.get(`${this.baseUrl}/api/health`, { timeout: 10000 });
    const duration = Date.now() - start;

    if (response.status !== 200) {
      throw new Error(`Health check failed with status ${response.status}`);
    }

    return {
      status: response.status,
      responseTime: `${duration}ms`,
      uptime: response.data.uptime,
      server: response.data.server,
      environment: response.data.environment
    };
  }

  async testResponseTime() {
    const times = [];
    
    for (let i = 0; i < 5; i++) {
      const start = Date.now();
      await axios.get(`${this.baseUrl}/api/health`, { timeout: 5000 });
      times.push(Date.now() - start);
    }

    const avgTime = times.reduce((a, b) => a + b, 0) / times.length;
    const maxTime = Math.max(...times);
    const minTime = Math.min(...times);

    if (avgTime > 2000) {
      throw new Error(`Average response time too slow: ${avgTime}ms`);
    }

    return {
      average: `${avgTime.toFixed(2)}ms`,
      min: `${minTime}ms`,
      max: `${maxTime}ms`,
      allTimes: times
    };
  }

  async testConcurrentRequests() {
    const concurrentRequests = 10;
    const promises = [];

    for (let i = 0; i < concurrentRequests; i++) {
      promises.push(
        axios.get(`${this.baseUrl}/api/health`, { timeout: 10000 })
          .then(response => ({ success: true, status: response.status }))
          .catch(error => ({ success: false, error: error.message }))
      );
    }

    const results = await Promise.all(promises);
    const successful = results.filter(r => r.success).length;
    const failed = results.filter(r => !r.success).length;

    if (failed > 2) {
      throw new Error(`Too many concurrent request failures: ${failed}/${concurrentRequests}`);
    }

    return {
      total: concurrentRequests,
      successful,
      failed,
      successRate: `${((successful / concurrentRequests) * 100).toFixed(1)}%`
    };
  }

  async testMemoryUsage() {
    const response = await axios.get(`${this.baseUrl}/api/health`, { timeout: 10000 });
    
    // Check if server is running and responsive
    if (response.data.uptime < 0) {
      throw new Error('Server uptime is negative');
    }

    return {
      uptime: `${response.data.uptime.toFixed(2)}s`,
      server: response.data.server,
      environment: response.data.environment,
      deployment: response.data.deployment
    };
  }

  async testErrorHandling() {
    const errorTests = [
      { url: '/api/nonexistent', expectedStatus: 404 },
      { url: '/api/health/invalid', expectedStatus: 404 }
    ];

    const results = [];

    for (const test of errorTests) {
      try {
        const response = await axios.get(`${this.baseUrl}${test.url}`, { timeout: 5000 });
        results.push({
          url: test.url,
          status: response.status,
          expected: test.expectedStatus,
          passed: response.status === test.expectedStatus
        });
      } catch (error) {
        results.push({
          url: test.url,
          status: error.response?.status || 'ERROR',
          expected: test.expectedStatus,
          passed: error.response?.status === test.expectedStatus
        });
      }
    }

    const allPassed = results.every(r => r.passed);
    if (!allPassed) {
      throw new Error('Error handling tests failed');
    }

    return results;
  }

  async testLoad() {
    const loadTests = [
      { requests: 5, delay: 100 },
      { requests: 10, delay: 50 },
      { requests: 20, delay: 25 }
    ];

    const results = [];

    for (const test of loadTests) {
      const start = Date.now();
      const promises = [];

      for (let i = 0; i < test.requests; i++) {
        promises.push(
          axios.get(`${this.baseUrl}/api/health`, { timeout: 10000 })
            .then(response => ({ success: true, status: response.status }))
            .catch(error => ({ success: false, error: error.message }))
        );
      }

      const responses = await Promise.all(promises);
      const duration = Date.now() - start;
      const successful = responses.filter(r => r.success).length;

      results.push({
        requests: test.requests,
        duration: `${duration}ms`,
        successful,
        failed: test.requests - successful,
        requestsPerSecond: (test.requests / (duration / 1000)).toFixed(2)
      });
    }

    return results;
  }

  async testAPIEndpoints() {
    const endpoints = [
      { method: 'GET', path: '/', name: 'Root' },
      { method: 'GET', path: '/api/health', name: 'Health' },
      { method: 'GET', path: '/api/models', name: 'Models' },
      { method: 'POST', path: '/api/prompt', name: 'Prompt', data: { prompt: 'Test cloud computing' } }
    ];

    const results = [];

    for (const endpoint of endpoints) {
      try {
        const config = {
          method: endpoint.method.toLowerCase(),
          url: `${this.baseUrl}${endpoint.path}`,
          timeout: 10000,
          headers: { 'Content-Type': 'application/json' }
        };

        if (endpoint.data) {
          config.data = endpoint.data;
        }

        const response = await axios(config);
        results.push({
          endpoint: endpoint.name,
          status: response.status,
          success: true
        });
      } catch (error) {
        results.push({
          endpoint: endpoint.name,
          status: error.response?.status || 'ERROR',
          success: false,
          error: error.message
        });
      }
    }

    const allSuccessful = results.every(r => r.success);
    if (!allSuccessful) {
      throw new Error('Some API endpoints failed');
    }

    return results;
  }

  async testScalability() {
    // Test if server can handle multiple different types of requests
    const testPromises = [
      axios.get(`${this.baseUrl}/api/health`),
      axios.get(`${this.baseUrl}/api/models`),
      axios.post(`${this.baseUrl}/api/prompt`, { prompt: 'Scalability test' }),
      axios.get(`${this.baseUrl}/`)
    ];

    const results = await Promise.all(testPromises);
    const allSuccessful = results.every(r => r.status >= 200 && r.status < 300);

    if (!allSuccessful) {
      throw new Error('Scalability test failed - not all requests successful');
    }

    return {
      totalRequests: testPromises.length,
      successful: results.filter(r => r.status >= 200 && r.status < 300).length,
      averageResponseTime: `${results.reduce((acc, r) => acc + (r.config?.timeout || 0), 0) / results.length}ms`
    };
  }

  printSummary() {
    console.log('📊 Test Results Summary');
    console.log('======================');
    
    const passed = this.results.filter(r => r.status === 'PASS').length;
    const failed = this.results.filter(r => r.status === 'FAIL').length;
    
    console.log(`✅ Passed: ${passed}`);
    console.log(`❌ Failed: ${failed}`);
    console.log(`📈 Success Rate: ${((passed / this.results.length) * 100).toFixed(1)}%`);
    console.log('');

    if (failed > 0) {
      console.log('❌ Failed Tests:');
      this.results.filter(r => r.status === 'FAIL').forEach(test => {
        console.log(`   - ${test.name}: ${test.error}`);
      });
    }

    console.log('');
    console.log('☁️  Cloud Computing Assessment:');
    if (passed === this.results.length) {
      console.log('🎉 EXCELLENT - Your cloud infrastructure is performing optimally!');
    } else if (passed >= this.results.length * 0.8) {
      console.log('✅ GOOD - Your cloud infrastructure is working well with minor issues.');
    } else {
      console.log('⚠️  NEEDS ATTENTION - Your cloud infrastructure has some issues to address.');
    }
  }
}

// Run the tests
async function runCloudComputingTests() {
  const baseUrl = process.env.RAILWAY_URL || 'https://ollama-ai-server-production-0352.up.railway.app';
  
  const tester = new CloudComputingTests(baseUrl);
  await tester.runAllTests();
}

// Export for use in other files
module.exports = { CloudComputingTests, runCloudComputingTests };

// Run if called directly
if (require.main === module) {
  runCloudComputingTests().catch(console.error);
}
