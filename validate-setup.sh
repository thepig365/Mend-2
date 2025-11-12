#!/bin/bash

echo "🔍 Mend Platform - Setup Validation"
echo "===================================="
echo ""

# Check Node.js
if command -v node &> /dev/null; then
    echo "✅ Node.js: $(node --version)"
else
    echo "❌ Node.js not found"
    exit 1
fi

# Check npm
if command -v npm &> /dev/null; then
    echo "✅ npm: $(npm --version)"
else
    echo "❌ npm not found"
    exit 1
fi

# Check dependencies
if [ -d "node_modules" ]; then
    echo "✅ Dependencies installed"
else
    echo "❌ Dependencies not installed - run: npm install"
    exit 1
fi

# Check .env.local
if [ -f ".env.local" ]; then
    echo "✅ .env.local file exists"
    echo ""
    echo "Checking environment variables..."
    node check-env.js
else
    echo "❌ .env.local not found"
    echo "   Run: ./setup-env.sh"
    exit 1
fi

echo ""
echo "📋 Next Steps:"
echo "1. Add your API keys to .env.local"
echo "2. Set up Supabase database (run migrations)"
echo "3. Run: npm run dev"
echo ""

