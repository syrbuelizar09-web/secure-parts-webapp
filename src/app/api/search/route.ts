import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const query = await req.json();

    let results = [];
    if (process.env.N8N_WEBHOOK_URL) {
      try {
        const n8nResponse = await fetch(process.env.N8N_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(query)
        });
        const n8nData = await n8nResponse.json();
        results = n8nData.results || [];
      } catch (err) {
        console.error('n8n search failed, falling back to simulation:', err);
        results = simulateVendorSearch(query);
      }
    } else {
      results = simulateVendorSearch(query);
    }

    const sortedResults = results.sort((a: any, b: any) => parseFloat(a.price) - parseFloat(b.price));

    return NextResponse.json({
      messages: [
        { type: 'text', content: `Search results for ${query.part || 'selected parts'}:` },
        ...sortedResults.slice(0, 3).map((res: any) => ({
          type: 'link',
          title: `${res.title} - $${res.price}`,
          url: res.url,
          vendor: res.vendor
        }))
      ]
    });
  } catch (error) {
    return NextResponse.json({ error: 'Search failed' }, { status: 500 });
  }
}

function simulateVendorSearch(query: any) {
  const vendors = [
    '4StateTrucks', 'FindItParts', 'YourTruckPartsNow', 'LKQ Heavy Truck',
    'Truck Parts World', 'FleetPride', 'US Truck Parts', 'Class8TruckParts'
  ];

  return vendors.map((vendor) => ({
    vendor,
    title: `${query.brand || ''} ${query.model || ''} ${query.part || 'Part'}`,
    price: (100 + Math.random() * 500).toFixed(2),
    url: `https://www.${vendor.toLowerCase().replace(/ /g, '')}.com/search?q=${encodeURIComponent(query.part || '')}`
  }));
}
