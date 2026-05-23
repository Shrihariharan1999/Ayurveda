import { NextRequest, NextResponse } from 'next/server';
import { getAppointments } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const passcode = request.headers.get('x-admin-passcode');
    if (passcode !== 'AmudhamAdmin@2026') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const appointments = await getAppointments();
    return NextResponse.json(appointments);
  } catch (error) {
    console.error('Error fetching appointments:', error);
    return NextResponse.json({ error: 'Failed to fetch appointments' }, { status: 500 });
  }
}