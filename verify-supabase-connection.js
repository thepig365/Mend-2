#!/usr/bin/env node

const https = require('https');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://jywkibogmahqhvirgtmv.supabase.co';

console.log('🔍 Verifying Supabase Project URL...\n');
console.log(`Testing: ${supabaseUrl}\n`);

// Try to connect to the Supabase REST endpoint
const url = new URL(supabaseUrl);
const testPath = '/rest/v1/';

const options = {
  hostname: url.hostname,
  port: 443,
  path: testPath,
  method: 'GET',
  headers: {
    'apikey': 'test',
    'Content-Type': 'application/json'
  },
  timeout: 5000
};

const req = https.request(options, (res) => {
  console.log(`Status Code: ${res.statusCode}`);
  
  if (res.statusCode === 200 || res.statusCode === 400 || res.statusCode === 401) {
    // 200 = success, 400/401 = endpoint exists but auth failed (which is expected)
    console.log('✅ URL is valid! The Supabase project exists.\n');
    console.log('The URL format is correct.');
    process.exit(0);
  } else if (res.statusCode === 404) {
    console.log('❌ URL not found. The project might not exist or URL is incorrect.\n');
    process.exit(1);
  } else {
    console.log(`⚠️  Unexpected status: ${res.statusCode}`);
    console.log('The URL might be correct, but we got an unexpected response.\n');
    process.exit(1);
  }
});

req.on('error', (error) => {
  if (error.code === 'ENOTFOUND') {
    console.log('❌ Domain not found. The URL is incorrect.\n');
    console.log('Please check your Supabase dashboard for the correct Project URL.');
  } else if (error.code === 'ETIMEDOUT') {
    console.log('⚠️  Connection timeout. The URL might be correct but unreachable.\n');
  } else {
    console.log(`❌ Error: ${error.message}\n`);
  }
  process.exit(1);
});

req.on('timeout', () => {
  req.destroy();
  console.log('⚠️  Request timeout. The URL might be correct but unreachable.\n');
  process.exit(1);
});

req.end();

