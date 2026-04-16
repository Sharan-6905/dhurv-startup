import { NextResponse } from 'next/server';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const symbol = searchParams.get('symbol') || 'AAPL';
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!apiKey) {
    // Fallback if no key exists
    return NextResponse.json({
      c: 150.00,
      d: 2.50,
      dp: 1.69,
      h: 151.20,
      l: 147.50,
      o: 148.00,
      pc: 147.50
    });
  }

  try {
    const res = await fetch(`https://finnhub.io/api/v1/quote?symbol=${symbol.toUpperCase()}&token=${apiKey}`);
    if (!res.ok) {
      throw new Error(`Failed to fetch from Finnhub: ${res.statusText}`);
    }
    const data = await res.json();
    
    // If the data is empty (c: 0 on invalid symbol)
    if (data.c === 0 && data.h === 0) {
      return NextResponse.json({ error: 'Symbol not found' }, { status: 404 });
    }

    return NextResponse.json(data);
  } catch (error: any) {
    console.error('Stock API Error:', error);
    return NextResponse.json({ error: 'Failed to fetch market data' }, { status: 500 });
  }
}
