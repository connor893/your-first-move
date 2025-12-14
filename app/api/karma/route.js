import { NextResponse } from 'next/server';
import { kv } from '@vercel/kv';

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

