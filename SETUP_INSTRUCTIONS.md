# Setup Instructions - Mend Platform

## Current Status

✅ nvm (Node Version Manager) has been installed
✅ .zshrc has been configured to load nvm automatically

## Next Steps

### Step 1: Restart Your Terminal

**Important:** Close and reopen your terminal, or run:
```bash
source ~/.zshrc
```

### Step 2: Install Node.js

Run this command:
```bash
nvm install --lts
nvm use --lts
nvm alias default node
```

Verify installation:
```bash
node --version
npm --version
```

You should see version numbers (e.g., v24.x.x and 10.x.x)

### Step 3: Install Project Dependencies

Navigate to the Mend directory and install:
```bash
cd /Users/leonzhmac/Mend
npm install
```

### Step 4: Quick Setup (Alternative)

Or use the setup script:
```bash
cd /Users/leonzhmac/Mend
./setup.sh
```

This will:
- Check/install Node.js
- Install all project dependencies
- Show next steps

## After Installation

1. **Set up environment variables:**
   ```bash
   cp .env.local.example .env.local
   # Edit .env.local with your API keys
   ```

2. **Set up Supabase:**
   - Create project at https://supabase.com
   - Run migrations from `supabase/migrations/` folder

3. **Start the app:**
   ```bash
   npm run dev
   ```

## Troubleshooting

### If `nvm` command not found after restarting terminal:

Add to your `~/.zshrc`:
```bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && \. "$NVM_DIR/nvm.sh"
[ -s "$NVM_DIR/bash_completion" ] && \. "$NVM_DIR/bash_completion"
```

Then run: `source ~/.zshrc`

### If Node.js installation fails:

Try:
```bash
nvm install node
nvm use node
```

### Check nvm is working:

```bash
nvm --version
nvm list
```

