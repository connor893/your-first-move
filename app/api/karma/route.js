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
    
    const karma = await kv.get(`user:${userId}:karma`) || 0;
    
    return NextResponse.json({ karma: parseInt(karma) });
  } catch (error) {
    console.error('Get karma error:', error);
    return NextResponse.json({ error: 'Failed to get karma' }, { status: 500 });
  }
}

