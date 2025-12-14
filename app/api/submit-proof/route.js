import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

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
      instruction,
      proofText: proofText.trim(),
      verifications: [],
      status: 'pending',
      createdAt: Date.now()
    };
    
    // Store proof
    await kv.set(`proof:${proofId}`, proof);
    
    // Add to verification queue
    await kv.lpush('queue:pending', proofId);
    
    return NextResponse.json(proof);
  } catch (error) {
    console.error('Submit proof error:', error);
    return NextResponse.json({ error: 'Failed to submit proof' }, { status: 500 });
  }
}

