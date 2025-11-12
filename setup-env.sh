#!/bin/bash

echo "🔧 Mend Platform - Environment Setup"
echo "===================================="
echo ""

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    cat > .env.local << 'EOF'
# Supabase Configuration
# Get these from your Supabase project: Settings > API
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url_here
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key_here

# Anthropic Claude API
# Get this from https://console.anthropic.com
ANTHROPIC_API_KEY=your_anthropic_api_key_here

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
EOF
    echo "✅ Created .env.local file"
else
    echo "ℹ️  .env.local already exists"
fi

echo ""
echo "📝 Next steps:"
echo "1. Edit .env.local and add your API keys"
echo "2. Set up Supabase database (see NEXT_STEPS.md)"
echo "3. Run: npm run dev"
echo ""

