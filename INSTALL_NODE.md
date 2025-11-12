# Installing Node.js for Mend Platform

Node.js is required to run the Mend platform. Here are the installation options:

## Option 1: Install via Homebrew (Recommended for macOS)

If you have Homebrew installed:

```bash
brew install node
```

To verify installation:
```bash
node --version
npm --version
```

## Option 2: Install via Node Version Manager (nvm) - Recommended

nvm allows you to manage multiple Node.js versions:

1. **Install nvm:**
```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
```

2. **Reload your shell:**
```bash
source ~/.zshrc
```

3. **Install Node.js (LTS version):**
```bash
nvm install --lts
nvm use --lts
```

4. **Verify installation:**
```bash
node --version
npm --version
```

## Option 3: Download from nodejs.org

1. Visit https://nodejs.org/
2. Download the LTS (Long Term Support) version for macOS
3. Run the installer
4. Restart your terminal

## After Installation

Once Node.js is installed, navigate to the Mend directory and install dependencies:

```bash
cd /Users/leonzhmac/Mend
npm install
```

## Verify Installation

Run these commands to verify everything is working:

```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

## Troubleshooting

If Node.js is installed but `npm` command doesn't work:
- Restart your terminal
- Check your PATH: `echo $PATH`
- Try: `export PATH="/usr/local/bin:$PATH"` (for Homebrew installations)

## Next Steps

After installing Node.js:
1. Run `npm install` in the Mend directory
2. Set up your `.env.local` file with Supabase and Anthropic API keys
3. Run the Supabase migrations
4. Start the dev server with `npm run dev`

