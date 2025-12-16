import { NextResponse } from 'next/server';
import { createClient } from '@vercel/kv';

const kv = createClient({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const proofId = searchParams.get('proofId');
    
    if (!proofId) {
      return NextResponse.json({ error: 'Missing proofId' }, { status: 400 });
    }
    
    const proof = await kv.get(`proof:${proofId}`);
    
    if (!proof) {
      return NextResponse.json({ error: 'Proof not found' }, { status: 404 });
    }
    
    return NextResponse.json({
      status: proof.status,
      proof: proof
    });
  } catch (error) {
    console.error('Get proof status error:', error);
    return NextResponse.json({ error: 'Failed to get proof status' }, { status: 500 });
  }
}

