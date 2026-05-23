import { NextRequest, NextResponse } from 'next/server';
import { getOrders } from '@/lib/db';

export async function GET(request: NextRequest) {
  try {
    const passcode = request.headers.get('x-admin-passcode');
    if (passcode !== 'AmudhamAdmin@2026') {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const orders = await getOrders();
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'Failed to fetch orders' }, { status: 500 });
  }
}