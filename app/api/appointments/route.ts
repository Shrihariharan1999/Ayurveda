import { NextRequest, NextResponse } from 'next/server';
import { addAppointment } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { name, email, age, locality, phone, service, doctor, date, time, notes } = await request.json();

    await addAppointment({ name, email, age, locality, phone, service, doctor, date, time, notes });

    return NextResponse.json({ message: 'Appointment booked successfully' }, { status: 201 });
  } catch (error) {
    console.error('Error booking appointment:', error);
    return NextResponse.json({ error: 'Failed to book appointment' }, { status: 500 });
  }
}