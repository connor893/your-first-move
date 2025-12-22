# Your First Move

A peer-verified accountability app that forces action for indecisive people.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Set up Vercel KV:
   - Go to [Vercel Dashboard](https://vercel.com/dashboard)
   - Create a new KV database
   - Copy the connection details

3. Create `.env.local` file:
```bash
KV_URL=your_vercel_kv_url_here
KV_REST_API_URL=your_vercel_kv_rest_api_url_here
KV_REST_API_TOKEN=your_vercel_kv_rest_api_token_here
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## How It Works

1. **Input**: User types their goal (e.g., "I want to get in shape")
2. **Classify**: App matches intent to an archetype (fitness, writing, app development)
3. **Action**: User receives ONE brutal instruction at a time
4. **Submit Proof**: User submits proof (order number, URL, screenshot, text)
5. **Verification**: Other users verify the proof (2-3 verifications needed based on karma)
6. **Progress**: Once verified, next step unlocks
7. **Complete**: After all steps, user sees completion screen with karma

## Karma System

- **New user (0-9 karma)**: Needs 3 verifications
- **Regular user (10-49 karma)**: Needs 2 verifications  
- **Trusted user (50+ karma)**: Needs 1 verification
- **Earn karma**: +1 for verifying others, +2 for getting verified

## Tech Stack

- Next.js 14 (App Router)
- Vercel KV (Redis)
- Tailwind CSS
- No authentication (localStorage-based user IDs)



