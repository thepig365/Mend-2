#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

const envPath = path.join(__dirname, '.env.local');

console.log('🔍 Checking Mend Platform Environment Setup...\n');

if (!fs.existsSync(envPath)) {
  console.log('❌ .env.local file not found!');
  console.log('   Run: ./setup-env.sh\n');
  process.exit(1);
}

const envContent = fs.readFileSync(envPath, 'utf8');
const envVars = {
  NEXT_PUBLIC_SUPABASE_URL: /NEXT_PUBLIC_SUPABASE_URL=(.+)/.exec(envContent)?.[1],
  NEXT_PUBLIC_SUPABASE_ANON_KEY: /NEXT_PUBLIC_SUPABASE_ANON_KEY=(.+)/.exec(envContent)?.[1],
  SUPABASE_SERVICE_ROLE_KEY: /SUPABASE_SERVICE_ROLE_KEY=(.+)/.exec(envContent)?.[1],
  ANTHROPIC_API_KEY: /ANTHROPIC_API_KEY=(.+)/.exec(envContent)?.[1],
  NEXT_PUBLIC_APP_URL: /NEXT_PUBLIC_APP_URL=(.+)/.exec(envContent)?.[1],
};

let allSet = true;

console.log('Environment Variables Status:\n');

Object.entries(envVars).forEach(([key, value]) => {
  const isSet = value && !value.includes('your_') && value.trim() !== '';
  const status = isSet ? '✅' : '❌';
  console.log(`${status} ${key}`);
  if (!isSet) {
    allSet = false;
  }
});

console.log('');

if (allSet) {
  console.log('✅ All environment variables are set!');
  console.log('   You can now run: npm run dev\n');
} else {
  console.log('⚠️  Some environment variables need to be set.');
  console.log('   Edit .env.local and add your API keys.\n');
  console.log('   See QUICK_SETUP_GUIDE.md for instructions.\n');
}

process.exit(allSet ? 0 : 1);

