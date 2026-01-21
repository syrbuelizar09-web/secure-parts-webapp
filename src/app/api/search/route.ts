import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const { vin, partName } = await request.json();

    if (!vin || !partName) {
      return NextResponse.json({ error: 'VIN and partName are required' }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json({ error: 'AI Configuration error' }, { status: 500 });
    }

    const systemRole = `You are TruckParts AI.
                 1. Accuracy over speed.
                 2. Compare 3 options (OEM, Aftermarket, Budget).
                 3. Use VIN to block incompatible parts.
                 4. Professional, business-grade tone.`;

    const prompt = `### VIN Intelligence
Анализируй трак с VIN: ${vin}.
Определи марку, модель, год выпуска, тип двигателя и основные характеристики.
Укажи, какие запчасти могут быть несовместимы с этой конфигурацией.

### Deep Search: ${partName}
Найди ${partName} для этого трака.
Выдай результат в виде таблицы (Markdown): Название, Артикул, Цена (USD), Надежность (%), Риск.
Сравни 3 варианта: OEM (Оригинал), Aftermarket (Качественный аналог), Budget (Дешевый вариант).

### Аналитический совет
В конце дай краткий совет: что из этого лучше купить и почему, учитывая характеристики трака.`;

    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemRole }] },
        contents: [{ parts: [{ text: prompt }] }]
      })
    });

    const data = await response.json();

    if (data.error) {
      return NextResponse.json({ error: data.error.message }, { status: 500 });
    }

    const aiText = data.candidates?.[0]?.content?.parts?.[0]?.text || "No response from AI.";

    return NextResponse.json({ result: aiText });

  } catch (error) {
    console.error('Deep Search Error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
