import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';
import { classifyIntent } from '@/lib/instructions';

export async function POST(request) {
  try {
    const { intent, userId } = await request.json();
    
    if (!intent || !userId) {
      return NextResponse.json({ error: 'Missing intent or userId' }, { status: 400 });
    }
    
    const classification = classifyIntent(intent);
    
    // Save initial progress
    await kv.set(`user:${userId}:progress`, {
      archetype: classification.archetype,
      domain: classification.domain,
      step: 0,
      instructions: classification.instructions
    });
    
    return NextResponse.json(classification);
  } catch (error) {
    console.error('Classification error:', error);
    return NextResponse.json({ error: 'Failed to classify intent' }, { status: 500 });
  }
}

