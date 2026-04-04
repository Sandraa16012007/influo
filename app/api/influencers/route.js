import { NextResponse } from 'next/server';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const brand = searchParams.get('brand');

  console.log("Checking Token:", process.env.TG_TOKEN ? "Token exists" : "TOKEN IS MISSING");

  if (!brand) {
    return NextResponse.json({ error: "No brand provided" }, { status: 400 });
  }

  try {
    const response = await fetch(
      `https://tg-9321ad1b-24d5-4254-84cb-b65881ca0fd6.tg-3452941248.i.tgcloud.io/restpp/query/Influo/get_influencers?brand_name=${brand}`,
      {
        method: 'GET',
        headers: {
          "Authorization": `Bearer ${process.env.TG_TOKEN}`,
          "Accept": "application/json, text/plain, */*",
          "Content-Type": "application/json"
        },
        // Prevents Next.js from caching a broken response
        cache: 'no-store'
      }
    );

    const data = await response.json();
    return NextResponse.json(data);

  } catch (err) {
    return NextResponse.json({ error: "Failed to connect to TigerGraph" }, { status: 500 });
  }
}