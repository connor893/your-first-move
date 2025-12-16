import { NextResponse } from 'next/server';
import { createClient } from '@vercel/kv';

const kv = createClient({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
    }
    
    // Get pending proof IDs
    const proofIds = await kv.lrange('queue:pending', 0, -1) || [];
    
    // Fetch all proofs
    const proofs = [];
    for (const proofId of proofIds) {
      const proof = await kv.get(`proof:${proofId}`);
      if (proof && proof.status === 'pending') {
        // Filter out own proofs and already voted on
        if (proof.userId !== userId && 
            !proof.verifications.some(v => v.voterId === userId)) {
          proofs.push(proof);
        }
      }
    }
    
    return NextResponse.json(proofs);
  } catch (error) {
    console.error('Get queue error:', error);
    return NextResponse.json({ error: 'Failed to get queue' }, { status: 500 });
  }
}

