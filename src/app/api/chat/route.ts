import { NextResponse } from 'next/server';
import { openai } from '@/lib/openai';
import { supabase } from '@/lib/supabase';

export async function POST(req: Request) {
  try {
    const { message, userId, language = 'en' } = await req.json();

    // 1. Log request to Supabase
    const { data: requestData, error: requestError } = await supabase
      .from('search_requests')
      .insert([{ user_id: userId, query: message, language }])
      .select()
      .single();

    // 2. Parse with OpenAI
    const systemPrompt = `
      You are an expert truck parts assistant.
      Parse the user's natural language query into a structured JSON format.
      Return ONLY valid JSON.
      Fields: { brand, model, year, vin, part, engine }
      Example input: "I need brake pads for a 2018 Peterbilt 579"
      Example output: { "brand": "Peterbilt", "model": "579", "year": "2018", "vin": null, "part": "brake pads", "engine": null }
      Be strictly accurate. Do not include any other text.
    `;

    const completion = await openai.chat.completions.create({
      model: "gpt-4-turbo-preview",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: message }
      ],
      temperature: 0.2,
      response_format: { type: "json_object" }
    });

    const parsedQuery = JSON.parse(completion.choices[0].message.content || '{}');

    // 3. Trigger Search via n8n workflow
    let searchResults = [];
    if (process.env.N8N_WEBHOOK_URL) {
      try {
        const n8nResponse = await fetch(process.env.N8N_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(parsedQuery)
        });
        const n8nData = await n8nResponse.json();
        searchResults = n8nData.results || [];
      } catch (err) {
        console.error('n8n search failed, falling back to simulation:', err);
        searchResults = await simulateVendorSearch(parsedQuery);
      }
    } else {
      searchResults = await simulateVendorSearch(parsedQuery);
    }

    // 4. Save results to Supabase
    if (requestData) {
      await supabase.from('search_results').insert(
        searchResults.map(res => ({
          request_id: requestData.id,
          vendor: res.vendor,
          title: res.title,
          price: res.price,
          url: res.url
        }))
      );
    }

    return NextResponse.json({
      parsedQuery,
      messages: [
        { type: 'text', content: `Here's what I found for your ${parsedQuery.part || 'request'}:` },
        ...searchResults.map(res => ({
          type: 'link',
          title: `${res.title} - $${res.price}`,
          url: res.url,
          vendor: res.vendor
        }))
      ]
    });

  } catch (error: any) {
    console.error('Chat API Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}

async function simulateVendorSearch(query: any) {
  const vendors = [
    '4StateTrucks', 'FindItParts', 'YourTruckPartsNow', 'LKQ Heavy Truck',
    'Truck Parts World', 'FleetPride', 'US Truck Parts', 'Class8TruckParts'
  ];

  // Simulate results from various vendors
  const results = vendors.slice(0, 3).map((vendor, i) => ({
    vendor,
    title: `${query.brand || ''} ${query.model || ''} ${query.part || 'Part'}`,
    price: (100 + Math.random() * 500).toFixed(2),
    url: `https://www.${vendor.toLowerCase().replace(/ /g, '')}.com/search?q=${encodeURIComponent(query.part || '')}`
  }));

  return results.sort((a, b) => parseFloat(a.price) - parseFloat(b.price));
}
