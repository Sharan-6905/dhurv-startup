import { NextResponse } from 'next/server';

export async function GET() {
  const apiKey = process.env.FINNHUB_API_KEY;

  if (!apiKey || apiKey === 'YOUR_FINNHUB_API_KEY') {
    // Return mock data if API key is not configured so the UI doesn't break
    return NextResponse.json([
      {
        id: 1,
        headline: "Tech Giants See Massive Growth in Q2, AI Infrastructure Investments Double",
        category: "technology",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=500&q=80",
        source: "MarketWatch",
        datetime: Date.now() / 1000 - 3600,
        summary: "Major technology firms are investing heavily in data center infrastructure to support new AI initiatives..."
      },
      {
        id: 2,
        headline: "Federal Reserve Hints at Possible Rate Cuts Later This Year",
        category: "business",
        image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=500&q=80",
        source: "Bloomberg",
        datetime: Date.now() / 1000 - 7200,
        summary: "During the latest policy meeting, officials signaled that inflation is finally cooling to sustainable levels."
      },
      {
        id: 3,
        headline: "Electric Vehicle Market Share Hits New Milestone Globally",
        category: "auto",
        image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=500&q=80",
        source: "Reuters",
        datetime: Date.now() / 1000 - 14400,
        summary: "Automakers are reporting record sales numbers for EVs, significantly reducing internal combustion engine forecasts."
      },
      {
        id: 4,
        headline: "Cryptocurrency Markets Rally Behind New Institutional Adoption ETFs",
        category: "crypto",
        image: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=500&q=80",
        source: "CoinDesk",
        datetime: Date.now() / 1000 - 18000,
        summary: "Following the SEC approval of spot ETFs, institutional capital is flowing rapidly into large market cap tokens."
      }
    ]);
  }

  // If an API key exists, fetch real data from Finnhub
  try {
    const response = await fetch(`https://finnhub.io/api/v1/news?category=general&token=${apiKey}`, {
      next: { revalidate: 3600 } // Cache for 1 hour
    });
    
    if (!response.ok) {
      throw new Error(`Finnhub returned ${response.status}`);
    }

    const data = await response.json();
    // Return top 10 articles
    return NextResponse.json(data.slice(0, 10));
  } catch (error) {
    console.error("Error fetching news:", error);
    return NextResponse.json({ error: 'Failed to fetch news' }, { status: 500 });
  }
}
