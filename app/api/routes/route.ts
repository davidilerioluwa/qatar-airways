import { NextResponse } from 'next/server';
import { searchAviasalesPrices, buildAviasalesSearchUrl, USD_TO_NGN } from '@/lib/travelpayouts';

export interface RouteItem {
  id: string;
  from: string;
  fromCity: string;
  fromCode: string;
  fromAirport: string;
  to: string;
  toCity: string;
  toCode: string;
  toAirport: string;
  country: string;
  region: 'middle-east' | 'europe' | 'asia' | 'americas' | 'africa';
  type: 'Direct Flight' | 'Via Doha';
  duration: string;
  frequency: string;
  baggage: string;
  priceNgn: number;
  formattedPrice: string;
  imageSrc: string;
  stopoverEligible: boolean;
  popularRank: number;
  isLivePrice?: boolean;
  liveAirline?: string;
  amountUsd?: number;
  liveOffersCount?: number;
  bookingUrl?: string;
}

interface CachedFare {
  amountUsd: number;
  amountNgn: number;
  formattedPrice: string;
  airlineName: string;
  offersCount: number;
  bookingUrl?: string;
  timestamp: number;
}

const fareCache = new Map<string, CachedFare>();
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 mins cache

async function fetchLiveFareForRoute(origin: string, destination: string): Promise<CachedFare | null> {
  const token = process.env.TRAVELPAYOUTS_API_TOKEN;
  if (!token) return null;

  const cacheKey = `${origin}-${destination}`;
  const cached = fareCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL_MS) {
    return cached;
  }

  try {
    const offers = await searchAviasalesPrices({
      origin,
      destination,
      currency: 'USD',
      oneWay: true,
    });

    if (offers && offers.length > 0) {
      const qrOffer = offers.find((o) => o.isQatarAirways);
      const bestOffer = qrOffer || offers[0];

      const result: CachedFare = {
        amountUsd: bestOffer.price,
        amountNgn: bestOffer.amountNgn,
        formattedPrice: bestOffer.formattedPriceNgn,
        airlineName: bestOffer.airlineName,
        offersCount: offers.length,
        bookingUrl: bestOffer.bookingUrl,
        timestamp: Date.now(),
      };
      fareCache.set(cacheKey, result);
      return result;
    }
  } catch (err: any) {
    console.warn(`[Travelpayouts Live Fetch Failed for ${origin}->${destination}]:`, err?.message);
  }
  return null;
}

// Master Qatar Airways network from Nigerian hubs (LOS & ABV) - One-Way Promotional Fares
const ALL_ROUTES: RouteItem[] = [
  {
    id: 'los-doh',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Doha (DOH)',
    toCity: 'Doha',
    toCode: 'DOH',
    toAirport: 'Hamad International Airport',
    country: 'Qatar',
    region: 'middle-east',
    type: 'Direct Flight',
    duration: '7h 45m',
    frequency: 'Daily (Non-stop)',
    baggage: '2 × 23kg',
    priceNgn: 790000,
    formattedPrice: '₦790,000',
    imageSrc: '/routes/doha1.jpg',
    stopoverEligible: true,
    popularRank: 1,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'DOH'),
  },
  {
    id: 'abv-doh',
    from: 'Abuja (ABV)',
    fromCity: 'Abuja',
    fromCode: 'ABV',
    fromAirport: 'Nnamdi Azikiwe International',
    to: 'Doha (DOH)',
    toCity: 'Doha',
    toCode: 'DOH',
    toAirport: 'Hamad International Airport',
    country: 'Qatar',
    region: 'middle-east',
    type: 'Direct Flight',
    duration: '7h 15m',
    frequency: 'Daily (Non-stop)',
    baggage: '2 × 23kg',
    priceNgn: 760000,
    formattedPrice: '₦760,000',
    imageSrc: '/routes/doha2.jpg',
    stopoverEligible: true,
    popularRank: 2,
    bookingUrl: buildAviasalesSearchUrl('ABV', 'DOH'),
  },
  {
    id: 'los-lhr',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'London (LHR)',
    toCity: 'London',
    toCode: 'LHR',
    toAirport: 'Heathrow Airport',
    country: 'United Kingdom',
    region: 'europe',
    type: 'Via Doha',
    duration: '12h 30m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 960000,
    formattedPrice: '₦960,000',
    imageSrc: '/routes/london.jpg',
    stopoverEligible: true,
    popularRank: 3,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'LHR'),
  },
  {
    id: 'abv-lhr',
    from: 'Abuja (ABV)',
    fromCity: 'Abuja',
    fromCode: 'ABV',
    fromAirport: 'Nnamdi Azikiwe International',
    to: 'London (LHR)',
    toCity: 'London',
    toCode: 'LHR',
    toAirport: 'Heathrow Airport',
    country: 'United Kingdom',
    region: 'europe',
    type: 'Via Doha',
    duration: '12h 15m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 930000,
    formattedPrice: '₦930,000',
    imageSrc: '/routes/london.jpg',
    stopoverEligible: true,
    popularRank: 4,
    bookingUrl: buildAviasalesSearchUrl('ABV', 'LHR'),
  },
  {
    id: 'los-can',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Guangzhou (CAN)',
    toCity: 'Guangzhou',
    toCode: 'CAN',
    toAirport: 'Baiyun International Airport',
    country: 'China',
    region: 'asia',
    type: 'Via Doha',
    duration: '16h 40m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 1150000,
    formattedPrice: '₦1,150,000',
    imageSrc: '/routes/guangzhou.jpg',
    stopoverEligible: true,
    popularRank: 5,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'CAN'),
  },
  {
    id: 'abv-can',
    from: 'Abuja (ABV)',
    fromCity: 'Abuja',
    fromCode: 'ABV',
    fromAirport: 'Nnamdi Azikiwe International',
    to: 'Guangzhou (CAN)',
    toCity: 'Guangzhou',
    toCode: 'CAN',
    toAirport: 'Baiyun International Airport',
    country: 'China',
    region: 'asia',
    type: 'Via Doha',
    duration: '16h 25m',
    frequency: '5x Weekly',
    baggage: '2 × 23kg',
    priceNgn: 1120000,
    formattedPrice: '₦1,120,000',
    imageSrc: '/routes/guangzhou.jpg',
    stopoverEligible: true,
    popularRank: 6,
    bookingUrl: buildAviasalesSearchUrl('ABV', 'CAN'),
  },
  {
    id: 'los-man',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Manchester (MAN)',
    toCity: 'Manchester',
    toCode: 'MAN',
    toAirport: 'Manchester Airport',
    country: 'United Kingdom',
    region: 'europe',
    type: 'Via Doha',
    duration: '13h 05m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 980000,
    formattedPrice: '₦980,000',
    imageSrc: 'https://images.unsplash.com/photo-1543832923-44667a44c804?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 7,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'MAN'),
  },
  {
    id: 'los-jfk',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'New York (JFK)',
    toCity: 'New York',
    toCode: 'JFK',
    toAirport: 'John F. Kennedy International',
    country: 'United States',
    region: 'americas',
    type: 'Via Doha',
    duration: '18h 50m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 1250000,
    formattedPrice: '₦1,250,000',
    imageSrc: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 8,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'JFK'),
  },
  {
    id: 'abv-jfk',
    from: 'Abuja (ABV)',
    fromCity: 'Abuja',
    fromCode: 'ABV',
    fromAirport: 'Nnamdi Azikiwe International',
    to: 'New York (JFK)',
    toCity: 'New York',
    toCode: 'JFK',
    toAirport: 'John F. Kennedy International',
    country: 'United States',
    region: 'americas',
    type: 'Via Doha',
    duration: '18h 35m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 1220000,
    formattedPrice: '₦1,220,000',
    imageSrc: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 9,
    bookingUrl: buildAviasalesSearchUrl('ABV', 'JFK'),
  },
  {
    id: 'los-dxb',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Dubai (DXB)',
    toCity: 'Dubai',
    toCode: 'DXB',
    toAirport: 'Dubai International Airport',
    country: 'United Arab Emirates',
    region: 'middle-east',
    type: 'Via Doha',
    duration: '10h 15m',
    frequency: 'Daily (2x)',
    baggage: '2 × 23kg',
    priceNgn: 840000,
    formattedPrice: '₦840,000',
    imageSrc: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 10,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'DXB'),
  },
  {
    id: 'los-jed',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Jeddah (JED)',
    toCity: 'Jeddah',
    toCode: 'JED',
    toAirport: 'King Abdulaziz International (Umrah)',
    country: 'Saudi Arabia',
    region: 'middle-east',
    type: 'Via Doha',
    duration: '9h 45m',
    frequency: 'Daily',
    baggage: '2 × 23kg + 5L Zamzam',
    priceNgn: 850000,
    formattedPrice: '₦850,000',
    imageSrc: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 11,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'JED'),
  },
  {
    id: 'abv-jed',
    from: 'Abuja (ABV)',
    fromCity: 'Abuja',
    fromCode: 'ABV',
    fromAirport: 'Nnamdi Azikiwe International',
    to: 'Jeddah (JED)',
    toCity: 'Jeddah',
    toCode: 'JED',
    toAirport: 'King Abdulaziz International (Umrah)',
    country: 'Saudi Arabia',
    region: 'middle-east',
    type: 'Via Doha',
    duration: '9h 25m',
    frequency: 'Daily',
    baggage: '2 × 23kg + 5L Zamzam',
    priceNgn: 820000,
    formattedPrice: '₦820,000',
    imageSrc: 'https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 12,
    bookingUrl: buildAviasalesSearchUrl('ABV', 'JED'),
  },
  {
    id: 'los-cdg',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Paris (CDG)',
    toCity: 'Paris',
    toCode: 'CDG',
    toAirport: 'Charles de Gaulle Airport',
    country: 'France',
    region: 'europe',
    type: 'Via Doha',
    duration: '13h 15m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 990000,
    formattedPrice: '₦990,000',
    imageSrc: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 13,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'CDG'),
  },
  {
    id: 'los-yyz',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Toronto (YYZ)',
    toCity: 'Toronto',
    toCode: 'YYZ',
    toAirport: 'Toronto Pearson International',
    country: 'Canada',
    region: 'americas',
    type: 'Via Doha',
    duration: '19h 45m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 1160000,
    formattedPrice: '₦1,160,000',
    imageSrc: 'https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 14,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'YYZ'),
  },
  {
    id: 'los-bkk',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Bangkok (BKK)',
    toCity: 'Bangkok',
    toCode: 'BKK',
    toAirport: 'Suvarnabhumi Airport',
    country: 'Thailand',
    region: 'asia',
    type: 'Via Doha',
    duration: '15h 25m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 1020000,
    formattedPrice: '₦1,020,000',
    imageSrc: 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 15,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'BKK'),
  },
  {
    id: 'los-ist',
    from: 'Lagos (LOS)',
    fromCity: 'Lagos',
    fromCode: 'LOS',
    fromAirport: 'Murtala Muhammed International',
    to: 'Istanbul (IST)',
    toCity: 'Istanbul',
    toCode: 'IST',
    toAirport: 'Istanbul International',
    country: 'Turkey',
    region: 'europe',
    type: 'Via Doha',
    duration: '11h 50m',
    frequency: 'Daily',
    baggage: '2 × 23kg',
    priceNgn: 910000,
    formattedPrice: '₦910,000',
    imageSrc: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=800&q=80',
    stopoverEligible: true,
    popularRank: 16,
    bookingUrl: buildAviasalesSearchUrl('LOS', 'IST'),
  },
];

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const origin = searchParams.get('origin')?.toUpperCase();
    const region = searchParams.get('region')?.toLowerCase();
    const query = searchParams.get('search')?.toLowerCase();
    const sort = searchParams.get('sort') || 'popular';

    let routes = [...ALL_ROUTES];

    // Filter by Origin (LOS or ABV)
    if (origin && origin !== 'ALL') {
      routes = routes.filter((r) => r.fromCode === origin);
    }

    // Filter by Region
    if (region && region !== 'all') {
      routes = routes.filter((r) => r.region === region);
    }

    // Filter by Search Query (City, Airport code, Country)
    if (query) {
      routes = routes.filter(
        (r) =>
          r.toCity.toLowerCase().includes(query) ||
          r.toCode.toLowerCase().includes(query) ||
          r.toAirport.toLowerCase().includes(query) ||
          r.country.toLowerCase().includes(query) ||
          r.fromCity.toLowerCase().includes(query)
      );
    }

    // If Travelpayouts token is connected, enrich routes with live pricing
    if (process.env.TRAVELPAYOUTS_API_TOKEN) {
      await Promise.allSettled(
        routes.map(async (route) => {
          const live = await fetchLiveFareForRoute(route.fromCode, route.toCode);
          if (live) {
            route.isLivePrice = true;
            route.liveAirline = live.airlineName;
            // Preserve competitive one-way promotional 'starting from' rate, or adopt lower live deals
            if (live.amountNgn < route.priceNgn) {
              route.amountUsd = live.amountUsd;
              route.priceNgn = live.amountNgn;
              route.formattedPrice = live.formattedPrice;
            }
            route.liveOffersCount = live.offersCount;
            if (live.bookingUrl) {
              route.bookingUrl = live.bookingUrl;
            }
          }
        })
      );
    }

    // Sort order
    if (sort === 'price-asc') {
      routes.sort((a, b) => a.priceNgn - b.priceNgn);
    } else if (sort === 'price-desc') {
      routes.sort((a, b) => b.priceNgn - a.priceNgn);
    } else {
      // Default: popularRank
      routes.sort((a, b) => a.popularRank - b.popularRank);
    }

    return NextResponse.json({
      success: true,
      count: routes.length,
      data: routes,
      timestamp: new Date().toISOString(),
      source: process.env.TRAVELPAYOUTS_API_TOKEN ? 'travelpayouts-aviasales' : 'scheduled-network',
      connected: Boolean(process.env.TRAVELPAYOUTS_API_TOKEN),
    });
  } catch (error: any) {
    console.error('Error fetching routes:', error);
    return NextResponse.json(
      {
        success: false,
        error: error.message || 'Failed to fetch flight routes',
      },
      { status: 500 }
    );
  }
}
