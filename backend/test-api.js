/**
 * API Testing Script
 * Tests all backend endpoints to verify functionality
 */

const axios = require('axios');
require('dotenv').config();

const PORT = process.env.PORT || 3000;
const BASE_URL = `http://localhost:${PORT}/api`;
let testMerchantId;
let testPaymentId;

// Color codes for console output
const colors = {
  green: '\x1b[32m',
  red: '\x1b[31m',
  yellow: '\x1b[33m',
  blue: '\x1b[36m',
  reset: '\x1b[0m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

async function test1_CreateMerchant() {
  log('\n📝 Test 1: Create Merchant', 'blue');
  try {
    const response = await axios.post(`${BASE_URL}/merchants`, {
      name: "Abebe's Coffee Shop",
      tin: "1234567890"
    });
    
    if (response.status === 201 && response.data.id) {
      testMerchantId = response.data.id;
      log(`✓ Merchant created successfully (ID: ${testMerchantId})`, 'green');
      log(`  Response: ${JSON.stringify(response.data)}`, 'reset');
      return true;
    }
  } catch (error) {
    log(`✗ Failed: ${error.response?.data?.error || error.message}`, 'red');
    return false;
  }
}

async function test2_CreateMerchantValidation() {
  log('\n📝 Test 2: Merchant Validation (should fail)', 'blue');
  try {
    await axios.post(`${BASE_URL}/merchants`, {
      name: "",
      tin: ""
    });
    log('✗ Validation should have failed', 'red');
    return false;
  } catch (error) {
    if (error.response?.status === 400) {
      log('✓ Validation working correctly', 'green');
      log(`  Error: ${JSON.stringify(error.response.data)}`, 'reset');
      return true;
    }
    log(`✗ Unexpected error: ${error.message}`, 'red');
    return false;
  }
}

async function test3_CreatePayment() {
  log('\n📝 Test 3: Create Payment Request', 'blue');
  try {
    const response = await axios.post(`${BASE_URL}/payments`, {
      merchantId: testMerchantId,
      amount: 500.00,
      currency: "ETB",
      description: "Coffee beans purchase"
    });
    
    if (response.status === 201 && response.data.id) {
      testPaymentId = response.data.id;
      log(`✓ Payment created successfully (ID: ${testPaymentId})`, 'green');
      log(`  Response: ${JSON.stringify(response.data)}`, 'reset');
      return true;
    }
  } catch (error) {
    log(`✗ Failed: ${error.response?.data?.error || error.message}`, 'red');
    return false;
  }
}

async function test4_CreatePaymentInvalidMerchant() {
  log('\n📝 Test 4: Create Payment with Invalid Merchant (should fail)', 'blue');
  try {
    await axios.post(`${BASE_URL}/payments`, {
      merchantId: 99999,
      amount: 100.00,
      currency: "ETB",
      description: "Test"
    });
    log('✗ Should have returned 404', 'red');
    return false;
  } catch (error) {
    if (error.response?.status === 404) {
      log('✓ Invalid merchant check working correctly', 'green');
      return true;
    }
    log(`✗ Unexpected error: ${error.message}`, 'red');
    return false;
  }
}

async function test5_GetPaymentStatus() {
  log('\n📝 Test 5: Get Payment Status', 'blue');
  try {
    const response = await axios.get(`${BASE_URL}/payments/${testPaymentId}`);
    
    if (response.status === 200 && response.data.status === 'PENDING') {
      log('✓ Payment status retrieved successfully', 'green');
      log(`  Response: ${JSON.stringify(response.data)}`, 'reset');
      return true;
    }
  } catch (error) {
    log(`✗ Failed: ${error.response?.data?.error || error.message}`, 'red');
    return false;
  }
}

async function test6_GetMerchantPayments() {
  log('\n📝 Test 6: Get Merchant Payments List', 'blue');
  try {
    const response = await axios.get(`${BASE_URL}/merchants/${testMerchantId}/payments`);
    
    if (response.status === 200 && Array.isArray(response.data.payments)) {
      log(`✓ Merchant payments retrieved (${response.data.payments.length} payments)`, 'green');
      log(`  Response: ${JSON.stringify(response.data)}`, 'reset');
      return true;
    }
  } catch (error) {
    log(`✗ Failed: ${error.response?.data?.error || error.message}`, 'red');
    return false;
  }
}

async function test7_ProcessPayment() {
  log('\n📝 Test 7: Process Payment', 'blue');
  try {
    const response = await axios.post(`${BASE_URL}/payments/${testPaymentId}/process`, {
      paymentMethod: "telebirr",
      phoneNumber: "+251911234567"
    });
    
    if (response.status === 200 && ['SUCCESS', 'FAILED'].includes(response.data.status)) {
      log(`✓ Payment processed: ${response.data.status}`, 'green');
      log(`  Response: ${JSON.stringify(response.data)}`, 'reset');
      return true;
    }
  } catch (error) {
    log(`✗ Failed: ${error.response?.data?.error || error.message}`, 'red');
    return false;
  }
}

async function test8_ProcessPaymentAgain() {
  log('\n📝 Test 8: Process Payment Again (should fail)', 'blue');
  try {
    await axios.post(`${BASE_URL}/payments/${testPaymentId}/process`, {
      paymentMethod: "bank",
      phoneNumber: "+251911234567"
    });
    log('✗ Should have returned 400 (payment already processed)', 'red');
    return false;
  } catch (error) {
    if (error.response?.status === 400) {
      log('✓ Duplicate processing prevention working correctly', 'green');
      log(`  Error: ${JSON.stringify(error.response.data)}`, 'reset');
      return true;
    }
    log(`✗ Unexpected error: ${error.message}`, 'red');
    return false;
  }
}

async function test9_InvalidPaymentMethod() {
  log('\n📝 Test 9: Invalid Payment Method (should fail)', 'blue');
  
  // Create a new payment for this test
  try {
    const createResponse = await axios.post(`${BASE_URL}/payments`, {
      merchantId: testMerchantId,
      amount: 100.00,
      currency: "ETB",
      description: "Test payment for validation"
    });
    
    const newPaymentId = createResponse.data.id;
    
    try {
      await axios.post(`${BASE_URL}/payments/${newPaymentId}/process`, {
        paymentMethod: "invalid_method",
        phoneNumber: "+251911234567"
      });
      log('✗ Should have returned 400 (invalid payment method)', 'red');
      return false;
    } catch (error) {
      if (error.response?.status === 400) {
        log('✓ Payment method validation working correctly', 'green');
        return true;
      }
      log(`✗ Unexpected error: ${error.message}`, 'red');
      return false;
    }
  } catch (error) {
    log(`✗ Failed to create test payment: ${error.message}`, 'red');
    return false;
  }
}

async function runAllTests() {
  log('='.repeat(60), 'yellow');
  log('🚀 Starting Backend API Tests', 'yellow');
  log('='.repeat(60), 'yellow');
  
  const tests = [
    test1_CreateMerchant,
    test2_CreateMerchantValidation,
    test3_CreatePayment,
    test4_CreatePaymentInvalidMerchant,
    test5_GetPaymentStatus,
    test6_GetMerchantPayments,
    test7_ProcessPayment,
    test8_ProcessPaymentAgain,
    test9_InvalidPaymentMethod
  ];
  
  let passed = 0;
  let failed = 0;
  
  for (const test of tests) {
    const result = await test();
    if (result) {
      passed++;
    } else {
      failed++;
    }
    await new Promise(resolve => setTimeout(resolve, 500)); // Small delay between tests
  }
  
  log('\n' + '='.repeat(60), 'yellow');
  log('📊 Test Results', 'yellow');
  log('='.repeat(60), 'yellow');
  log(`Total Tests: ${tests.length}`, 'blue');
  log(`Passed: ${passed}`, 'green');
  log(`Failed: ${failed}`, 'red');
  log('='.repeat(60), 'yellow');
  
  if (failed === 0) {
    log('\n✅ All tests passed! Backend API is working correctly.', 'green');
    process.exit(0);
  } else {
    log('\n❌ Some tests failed. Please review the errors above.', 'red');
    process.exit(1);
  }
}

// Check if server is running
axios.get(`${BASE_URL.replace('/api', '')}/api-docs`)
  .then(() => {
    log('✓ Server is running', 'green');
    runAllTests();
  })
  .catch(() => {
    log('✗ Server is not running. Please start the server first:', 'red');
    log('  1. Start PostgreSQL: docker-compose up -d', 'yellow');
    log('  2. Install dependencies: cd backend && npm install', 'yellow');
    log('  3. Start server: npm start', 'yellow');
    process.exit(1);
  });
