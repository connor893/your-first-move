import { NextResponse } from 'next/server';
import { createClient } from '@vercel/kv';
import { INSTRUCTIONS } from '@/lib/instructions';

const kv = createClient({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

function classifyIntent(intent) {
  const lower = intent.toLowerCase();
  
  // Dating - match: girlfriend, boyfriend, partner, dating, relationship, etc
  if (lower.match(/girlfriend|boyfriend|partner|dating|date|relationship|romance|love|single|meet someone|tinder|hinge|bumble/)) {
    return { archetype: 'spend_money', domain: 'dating' };
  }
  
  // Fitness - match: gym, workout, fitness, get in shape, etc
  if (lower.match(/gym|workout|fitness|exercise|lose weight|get fit|in shape|muscles|strong|healthy|weight loss|run|lift/)) {
    return { archetype: 'acquire_tool', domain: 'fitness' };
  }
  
  // Podcast
  if (lower.match(/podcast/)) {
    return { archetype: 'acquire_tool', domain: 'podcast' };
  }
  
  // Music
  if (lower.match(/music|beat|produce|song|track|album/)) {
    return { archetype: 'acquire_tool', domain: 'music' };
  }
  
  // Writing
  if (lower.match(/write|writing|blog|article|content|newsletter|book/)) {
    return { archetype: 'publish_publicly', domain: 'writing' };
  }
  
  // Business
  if (lower.match(/business|startup|idea|company|entrepreneur|launch|product|saas/)) {
    return { archetype: 'publish_publicly', domain: 'business' };
  }
  
  // Career
  if (lower.match(/job|career|hired|work|promotion|raise|salary|interview/)) {
    if (lower.match(/change|switch|quit|transition|new/)) {
      return { archetype: 'burn_ships', domain: 'career_change' };
    }
    return { archetype: 'contact_human', domain: 'job_search' };
  }
  
  // Coding/Building
  if (lower.match(/app|build|code|website|software|program|develop|coding/)) {
    return { archetype: 'ship_ugly_version', domain: 'app' };
  }
  
  // Default
  return { archetype: 'publish_publicly', domain: 'writing' };
}

export async function POST(request) {
  try {
    const { intent, userId } = await request.json();
    
    if (!intent || !userId) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const classification = classifyIntent(intent);
    const instructions = INSTRUCTIONS[classification.archetype]?.[classification.domain];
    
    if (!instructions) {
      return NextResponse.json({ error: 'No instructions found' }, { status: 404 });
    }

    const transformedInstructions = instructions.map(step => ({
      text: step.text,
      proofPrompt: step.proofPrompt,
      proofType: step.proofType
    }));

    await kv.set(`user:${userId}:progress`, {
      archetype: classification.archetype,
      domain: classification.domain,
      step: 0,
      instructions: transformedInstructions,
      updatedAt: Date.now()
    });

    return NextResponse.json({
      archetype: classification.archetype,
      domain: classification.domain,
      instructions: transformedInstructions
    });
  } catch (error) {
    console.error('Classification error:', error);
    return NextResponse.json({ error: 'Failed to classify' }, { status: 500 });
  }
}
