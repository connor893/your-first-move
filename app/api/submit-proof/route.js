import { NextResponse } from 'next/server';
import { createClient } from '@vercel/kv';

const kv = createClient({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

export async function POST(request) {
  try {
    const { userId, step, instruction, proofText } = await request.json();
    
    if (!userId || step === undefined || !instruction || !proofText) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    if (!proofText.trim()) {
      return NextResponse.json({ error: 'Proof cannot be empty' }, { status: 400 });
    }
    
    const proofId = `proof_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
    
    const proof = {
      id: proofId,
      userId,
      step,
      text: instruction,
      proofText: proofText.trim(),
      verifications: [],
      status: 'pending',
      createdAt: Date.now()
    };
    
    // TESTING MODE START: Auto-approve all proofs
    // TESTING MODE: Auto-approve all proofs
    proof.status = 'verified';
    // Don't add to queue in testing mode
    // TESTING MODE END
    
    // Store proof
    await kv.set(`proof:${proofId}`, proof);
    
    // TESTING MODE START: Skip queue
    // Add to verification queue
    // await kv.lpush('queue:pending', proofId);
    // TESTING MODE END
    
    return NextResponse.json(proof);
  } catch (error) {
    console.error('Submit proof error:', error);
    return NextResponse.json({ error: 'Failed to submit proof' }, { status: 500 });
  }
}

