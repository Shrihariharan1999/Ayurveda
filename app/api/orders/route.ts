import { NextRequest, NextResponse } from 'next/server';
import { addOrder } from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const { customer_name, email, phone, products, total } = await request.json();

    await addOrder({ customer_name, email, phone, products, total });

    return NextResponse.json({ message: 'Order placed successfully' }, { status: 201 });
  } catch (error) {
    console.error('Error placing order:', error);
    return NextResponse.json({ error: 'Failed to place order' }, { status: 500 });
  }
}