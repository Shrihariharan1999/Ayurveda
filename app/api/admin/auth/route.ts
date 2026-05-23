import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { password } = await request.json();

    if (password === 'AmudhamAdmin@2026') {
      return NextResponse.json({ success: true, message: 'Authentication successful' });
    } else {
      return NextResponse.json({ success: false, error: 'Invalid admin passcode' }, { status: 401 });
    }
  } catch (error) {
    console.error('Error during admin auth:', error);
    return NextResponse.json({ success: false, error: 'Authentication failed' }, { status: 500 });
  }
}
