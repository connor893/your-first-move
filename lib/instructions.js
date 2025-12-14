export const INSTRUCTIONS = {
  acquire_tool: {
    domain: "fitness",
    steps: [
      {
        instruction: "Buy a 20lb kettlebell on Amazon right now. Not tomorrow. Spend the $35. You won't use a gym membership.",
        proofPrompt: "Paste your Amazon order number (format: 123-1234567-1234567):",
        proofType: "order_number"
      },
      {
        instruction: "Download the Simple & Sinister PDF. It's free. You'll find it in 30 seconds on Google.",
        proofPrompt: "Type the author's name and what chapter 1 is called:",
        proofType: "text"
      },
      {
        instruction: "Do 10 kettlebell swings right now. Film yourself. Post it to X/Twitter or text it to a friend.",
        proofPrompt: "Paste the tweet URL or screenshot URL:",
        proofType: "url"
      },
      {
        instruction: "Set tomorrow's alarm for 6:30am. Label it 'SWING THE BELL'.",
        proofPrompt: "Upload screenshot of your alarm to imgur.com and paste URL:",
        proofType: "screenshot"
      },
      {
        instruction: "Do 5 sets of 10 swings tomorrow morning. Before you check your phone. Film the last set.",
        proofPrompt: "Paste video URL (Twitter, Instagram, or imgur):",
        proofType: "url"
      }
    ]
  },
  publish_publicly: {
    domain: "writing",
    steps: [
      {
        instruction: "Post 200 words on X/Twitter about something you know better than most people. No thread. One tweet.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        instruction: "Write a 500-word article on Medium or Substack. Publish it. Don't edit it 20 times. Ship it broken.",
        proofPrompt: "Paste your published article URL:",
        proofType: "url"
      },
      {
        instruction: "Share that article in 3 Facebook groups or Reddit threads. Don't ask permission. Just post it.",
        proofPrompt: "Paste one of the post URLs:",
        proofType: "url"
      },
      {
        instruction: "Email 10 people you respect and ask them to read it. Include the link. Send it now.",
        proofPrompt: "Paste a screenshot of your sent email (blur names if needed):",
        proofType: "screenshot"
      },
      {
        instruction: "Write another 500-word article tomorrow. Same topic. Publish it. Build momentum, not perfection.",
        proofPrompt: "Paste your second article URL:",
        proofType: "url"
      }
    ]
  },
  ship_ugly_version: {
    domain: "app",
    steps: [
      {
        instruction: "Deploy your app to Vercel right now. Broken is better than perfect-in-your-head.",
        proofPrompt: "Paste your live app URL (ending in .vercel.app):",
        proofType: "url"
      },
      {
        instruction: "Share the link on X/Twitter. Tag it #buildinpublic. Get your first user today.",
        proofPrompt: "Paste your tweet URL:",
        proofType: "url"
      },
      {
        instruction: "Fix one critical bug. Deploy again. Don't add features. Just make it work.",
        proofPrompt: "Paste your updated Vercel deployment URL:",
        proofType: "url"
      },
      {
        instruction: "Get 3 people to use it. Friends, family, strangers. Screenshot their feedback.",
        proofPrompt: "Paste screenshot URL of feedback (imgur or similar):",
        proofType: "screenshot"
      },
      {
        instruction: "Add one feature based on their feedback. Deploy. Ship fast, not perfect.",
        proofPrompt: "Paste your final deployment URL with the new feature:",
        proofType: "url"
      }
    ]
  }
};

export function classifyIntent(intent) {
  const lower = intent.toLowerCase();
  
  // Fitness keywords
  if (lower.includes('fitness') || lower.includes('gym') || lower.includes('workout') || 
      lower.includes('exercise') || lower.includes('shape') || lower.includes('weight') ||
      lower.includes('muscle') || lower.includes('strength') || lower.includes('health')) {
    return {
      archetype: 'acquire_tool',
      domain: 'fitness',
      instructions: INSTRUCTIONS.acquire_tool
    };
  }
  
  // Writing keywords
  if (lower.includes('write') || lower.includes('blog') || lower.includes('article') ||
      lower.includes('content') || lower.includes('publish') || lower.includes('author') ||
      lower.includes('book') || lower.includes('essay') || lower.includes('story')) {
    return {
      archetype: 'publish_publicly',
      domain: 'writing',
      instructions: INSTRUCTIONS.publish_publicly
    };
  }
  
  // App/development keywords
  if (lower.includes('app') || lower.includes('build') || lower.includes('code') ||
      lower.includes('software') || lower.includes('website') || lower.includes('product') ||
      lower.includes('startup') || lower.includes('saas') || lower.includes('deploy') ||
      lower.includes('programming') || lower.includes('developer')) {
    return {
      archetype: 'ship_ugly_version',
      domain: 'app',
      instructions: INSTRUCTIONS.ship_ugly_version
    };
  }
  
  // Default to fitness if unclear
  return {
    archetype: 'acquire_tool',
    domain: 'fitness',
    instructions: INSTRUCTIONS.acquire_tool
  };
}

