#!/bin/bash

echo "🚀 Mend Platform Setup Script"
echo "=============================="
echo ""

# Load nvm
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"

# Check if Node.js is installed
if command -v node &> /dev/null; then
    echo "✅ Node.js is already installed:"
    node --version
    npm --version
    echo ""
else
    echo "📦 Installing Node.js LTS version..."
    nvm install --lts
    nvm use --lts
    nvm alias default node
    echo ""
    echo "✅ Node.js installed:"
    node --version
    npm --version
    echo ""
fi

# Install dependencies
echo "📦 Installing project dependencies..."
cd /Users/leonzhmac/Mend
npm install

echo ""
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Create .env.local file (copy from .env.local.example)"
echo "2. Add your Supabase and Anthropic API keys"
echo "3. Run Supabase migrations"
echo "4. Start dev server: npm run dev"
echo ""

