import { NextResponse } from 'next/server';
import { Duffel } from '@duffel/api';

const DUFFEL_ACCESS_TOKEN = process.env.DUFFEL_ACCESS_TOKEN || '';
const USD_TO_NGN = 1550;

const duffel = new Duffel({
  token: DUFFEL_ACCESS_TOKEN,
});

export async function POST(request: Request) {
  try {
    if (!DUFFEL_ACCESS_TOKEN) {
      // For demo purposes if token is not set
      console.warn("DUFFEL_ACCESS_TOKEN is not set. Returning mock data.");
      return NextResponse.json({
        data: generateMockOffers()
      });
    }

    const body = await request.json();
    const { origin, destination, departureDate, returnDate, adults, cabinClass } = body;

    const slices = [
      {
        origin,
        destination,
        departure_date: departureDate,
      }
    ];

    if (returnDate) {
      slices.push({
        origin: destination,
        destination: origin,
        departure_date: returnDate,
      });
    }

    const passengers = Array(Number(adults) || 1).fill({ type: 'adult' });

    const offerRequestResponse = await duffel.offerRequests.create({
      slices: slices as any,
      passengers,
      cabin_class: cabinClass || 'economy',
      return_offers: true,
    });

    const offers = offerRequestResponse.data.offers;

    const formattedOffers = offers.map(offer => {
      const owner = offer.owner;
      const isQatarAirways = owner.iata_code === 'QR';
      const isDuffelAirways = owner.iata_code === 'ZZ';
      
      const totalAmount = parseFloat(offer.total_amount);
      const amountNgn = totalAmount * USD_TO_NGN;

      const sliceData = offer.slices.map(slice => ({
        departureAirport: slice.origin.iata_code,
        arrivalAirport: slice.destination.iata_code,
        departureTime: slice.segments[0].departing_at,
        arrivalTime: slice.segments[slice.segments.length - 1].arriving_at,
        duration: slice.duration,
        stops: slice.segments.length - 1
      }));

      return {
        id: offer.id,
        airlineName: owner.name,
        airlineIata: owner.iata_code,
        isQatarAirways,
        isDuffelAirways,
        totalAmount,
        currency: offer.total_currency,
        amountNgn,
        slices: sliceData
      };
    });

    // Sort: QR first, then ZZ, then by price
    formattedOffers.sort((a, b) => {
      if (a.isQatarAirways && !b.isQatarAirways) return -1;
      if (!a.isQatarAirways && b.isQatarAirways) return 1;
      return a.totalAmount - b.totalAmount;
    });

    return NextResponse.json({ data: formattedOffers });

  } catch (error: any) {
    console.error("Duffel API Error:", error);
    return NextResponse.json({ 
      error: error.message || "Failed to search flights. Please try again." 
    }, { status: 500 });
  }
}

function generateMockOffers() {
  return [
    {
      id: 'mock_1',
      airlineName: 'Qatar Airways',
      airlineIata: 'QR',
      isQatarAirways: true,
      isDuffelAirways: false,
      totalAmount: 920.00,
      currency: 'USD',
      amountNgn: 920 * 1550,
      slices: [
        {
          departureAirport: 'LOS',
          arrivalAirport: 'DOH',
          departureTime: new Date().toISOString(),
          arrivalTime: new Date(Date.now() + 8 * 3600 * 1000).toISOString(),
          duration: 'PT8H',
          stops: 0
        }
      ]
    },
    {
      id: 'mock_2',
      airlineName: 'Duffel Airways',
      airlineIata: 'ZZ',
      isQatarAirways: false,
      isDuffelAirways: true,
      totalAmount: 850.00,
      currency: 'USD',
      amountNgn: 850 * 1550,
      slices: [
        {
          departureAirport: 'LOS',
          arrivalAirport: 'DOH',
          departureTime: new Date().toISOString(),
          arrivalTime: new Date(Date.now() + 10 * 3600 * 1000).toISOString(),
          duration: 'PT10H',
          stops: 1
        }
      ]
    }
  ];
}
