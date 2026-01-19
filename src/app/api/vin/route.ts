import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { vin } = await req.json();

    if (!vin || vin.length !== 17) {
      return NextResponse.json({ error: 'Invalid VIN' }, { status: 400 });
    }

    // Simulate VIN lookup
    // In production, use an API like NHTSA or similar
    const vinData = {
      brand: 'Peterbilt',
      model: '579',
      year: '2018',
      engine: 'PACCAR MX-13',
      recommendedParts: ['Brake Pads', 'Oil Filter', 'Air Filter']
    };

    return NextResponse.json(vinData);
  } catch (error) {
    return NextResponse.json({ error: 'VIN Lookup failed' }, { status: 500 });
  }
}
