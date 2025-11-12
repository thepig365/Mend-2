#!/bin/bash

echo "🔧 Mend Platform - Node.js Installation Helper"
echo "=============================================="
echo ""

# Check if nvm is already installed
if [ -s "$HOME/.nvm/nvm.sh" ]; then
    echo "✅ nvm is already installed!"
    source "$HOME/.nvm/nvm.sh"
    nvm install --lts
    nvm use --lts
    echo ""
    echo "✅ Node.js installed successfully!"
    node --version
    npm --version
    exit 0
fi

echo "Installing nvm (Node Version Manager)..."
echo ""

# Install nvm
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

echo ""
echo "📝 Please run these commands:"
echo "   source ~/.zshrc"
echo "   nvm install --lts"
echo "   nvm use --lts"
echo ""
echo "Or restart your terminal and run:"
echo "   nvm install --lts"
echo "   nvm use --lts"
