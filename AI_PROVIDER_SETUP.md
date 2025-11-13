# AI Provider Setup Guide

Mend now supports multiple AI providers for generating emotional reflections. You can use either **OpenAI GPT-4** (recommended) or **Anthropic Claude**.

## Quick Setup

### Option 1: OpenAI GPT-4 (Recommended) ⭐

**Why OpenAI?**
- Excellent emotional intelligence and empathy
- More reliable API availability
- Better at understanding nuanced emotions
- Faster response times
- More cost-effective for emotional reflections

**Setup:**
1. Get your API key: https://platform.openai.com/api-keys
2. Add to `.env.local`:
   ```env
   OPENAI_API_KEY=sk-...
   ```

### Option 2: Anthropic Claude

**Setup:**
1. Get your API key: https://console.anthropic.com
2. Add to `.env.local`:
   ```env
   ANTHROPIC_API_KEY=sk-ant-...
   ```

### Option 3: Use Both (Automatic Fallback)

If you configure both, Mend will:
- Use OpenAI by default
- Automatically fall back to Anthropic if OpenAI fails

## Configuration

### Choose Your Provider

Add to `.env.local` to explicitly choose:
```env
AI_PROVIDER=openai    # or 'anthropic'
```

If not specified, defaults to OpenAI.

## Installation

After adding your API key, install the required package:

```bash
npm install openai
```

Then restart your dev server:
```bash
npm run dev
```

## Testing

Sign in and generate a reflection at `/reflect`. The system will automatically use the configured provider.

## Pricing Comparison

### OpenAI GPT-4o
- ~$2.50 per 1M input tokens
- ~$10 per 1M output tokens
- Excellent for emotional reflections

### Anthropic Claude 3.5 Sonnet
- ~$3 per 1M input tokens
- ~$15 per 1M output tokens
- Also excellent, but slightly more expensive

## Recommendation

For emotional healing reflections, **OpenAI GPT-4o is recommended** because:
1. Better emotional understanding
2. More reliable API
3. Better cost-effectiveness
4. Faster responses

