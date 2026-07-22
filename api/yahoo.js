// Vercel serverless function: /api/yahoo
//
// Fetches Yahoo Finance chart data server-side and hands it back as
// plain JSON. Runs on Vercel's servers, not in the user's browser, so:
//   - no CORS problem (this is a same-origin API route to the browser)
//   - no dependency on a third-party proxy's uptime/rate limits
//   - one direct hop to Yahoo instead of browser -> proxy -> Yahoo
//
// Usage: /api/yahoo?symbol=AAPL&range=5d&interval=1d

export default async function handler(req, res) {
  const { symbol, range = "5d", interval = "1d" } = req.query;

  if (!symbol) {
    return res.status(400).json({ error: "symbol query param is required" });
  }

  const yahooUrl =
    `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(symbol)}` +
    `?range=${encodeURIComponent(range)}&interval=${encodeURIComponent(interval)}`;

  try {
    const yahooRes = await fetch(yahooUrl, {
      headers: {
        // Yahoo's endpoint is picky about requests with no browser-like UA
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36",
        Accept: "application/json",
      },
    });

    if (!yahooRes.ok) {
      return res
        .status(yahooRes.status)
        .json({ error: `Yahoo Finance responded with ${yahooRes.status}` });
    }

    const data = await yahooRes.json();

    // Cache at the edge/CDN for 60s, serve stale for up to 5 min while
    // revalidating in the background — smooths out traffic spikes and
    // makes repeat visits near-instant without hammering Yahoo.
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=60, stale-while-revalidate=300"
    );
    return res.status(200).json(data);
  } catch (err) {
    return res.status(500).json({ error: err.message || "Fetch failed" });
  }
}