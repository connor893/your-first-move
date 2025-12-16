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
    
    const progress = await kv.get(`user:${userId}:progress`);
    
    return NextResponse.json(progress || null);
  } catch (error) {
    console.error('Get progress error:', error);
    return NextResponse.json({ error: 'Failed to get progress' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { userId, progress } = await request.json();
    
    if (!userId || !progress) {
      return NextResponse.json({ error: 'Missing userId or progress' }, { status: 400 });
    }
    
    await kv.set(`user:${userId}:progress`, progress);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Save progress error:', error);
    return NextResponse.json({ error: 'Failed to save progress' }, { status: 500 });
  }
}

export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('userId');
    
    if (!userId) {
      return NextResponse.json({ error: 'Missing userId' }, { status: 400 });
    }
    
    await kv.del(`user:${userId}:progress`);
    
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Delete progress error:', error);
    return NextResponse.json({ error: 'Failed to delete progress' }, { status: 500 });
  }
}

