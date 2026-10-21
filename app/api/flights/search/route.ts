import { NextResponse } from 'next/server';
import { searchAviasalesPrices, NormalizedFlightOffer } from '@/lib/travelpayouts';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { origin, destination, departureDate, returnDate } = body;

    const offers = await searchAviasalesPrices({
      origin: origin || 'LOS',
      destination: destination || 'DOH',
      departureDate: departureDate || undefined,
      returnDate: returnDate || undefined,
      currency: 'USD',
      oneWay: !Boolean(returnDate),
    });

    // Sort: Qatar Airways (QR) prioritized, then by lowest fare
    offers.sort((a: NormalizedFlightOffer, b: NormalizedFlightOffer) => {
      if (a.isQatarAirways && !b.isQatarAirways) return -1;
      if (!a.isQatarAirways && b.isQatarAirways) return 1;
      return a.price - b.price;
    });

    return NextResponse.json({ 
      success: true,
      data: offers 
    });

  } catch (error: any) {
    console.error("Aviasales Flight Search Error:", error);
    return NextResponse.json({ 
      error: error.message || "Failed to search flights. Please try again." 
    }, { status: 500 });
  }
}
