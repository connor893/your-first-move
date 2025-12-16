import { NextResponse } from 'next/server';
import { createClient } from '@vercel/kv';

const kv = createClient({
  url: process.env.UPSTASH_REDIS_REST_URL,
  token: process.env.UPSTASH_REDIS_REST_TOKEN,
});

function getRequiredVerifications(karma) {
  if (karma >= 50) return 1; // Trusted
  if (karma >= 10) return 2; // Regular
  return 3; // New user
}

export async function POST(request) {
  try {
    const { userId, proofId, vote } = await request.json();
    
    if (!userId || !proofId || !vote) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }
    
    if (vote !== 'approve' && vote !== 'reject') {
      return NextResponse.json({ error: 'Invalid vote' }, { status: 400 });
    }
    
    // Get proof
    const proof = await kv.get(`proof:${proofId}`);
    if (!proof) {
      return NextResponse.json({ error: 'Proof not found' }, { status: 404 });
    }
    
    // Check if already voted
    if (proof.verifications.some(v => v.voterId === userId)) {
      return NextResponse.json({ error: 'Already voted' }, { status: 400 });
    }
    
    // Check if own proof
    if (proof.userId === userId) {
      return NextResponse.json({ error: 'Cannot vote on own proof' }, { status: 400 });
    }
    
    // Add verification
    proof.verifications.push({
      voterId: userId,
      vote,
      votedAt: Date.now()
    });
    
    // Get proof owner's karma to determine required verifications
    const ownerKarma = await kv.get(`user:${proof.userId}:karma`) || 0;
    const requiredVerifications = getRequiredVerifications(parseInt(ownerKarma));
    
    const approves = proof.verifications.filter(v => v.vote === 'approve').length;
    const rejects = proof.verifications.filter(v => v.vote === 'reject').length;
    
    // Check if enough votes
    if (approves >= requiredVerifications) {
      proof.status = 'verified';
      // Remove from queue
      await kv.lrem('queue:pending', 0, proofId);
      // Award karma to proof owner
      const newOwnerKarma = parseInt(ownerKarma) + 2;
      await kv.set(`user:${proof.userId}:karma`, newOwnerKarma);
    } else if (rejects >= requiredVerifications) {
      proof.status = 'rejected';
      // Remove from queue
      await kv.lrem('queue:pending', 0, proofId);
    }
    
    // Save updated proof
    await kv.set(`proof:${proofId}`, proof);
    
    // Increment voter's karma
    const voterKarma = await kv.get(`user:${userId}:karma`) || 0;
    const newVoterKarma = parseInt(voterKarma) + 1;
    await kv.set(`user:${userId}:karma`, newVoterKarma);
    
    return NextResponse.json({ 
      success: true, 
      newKarma: newVoterKarma,
      proofStatus: proof.status
    });
  } catch (error) {
    console.error('Vote error:', error);
    return NextResponse.json({ error: 'Failed to vote' }, { status: 500 });
  }
}

