import type { ScanResult } from "@/types";

interface GoogleSearchResponse {
  items?: Array<{
    link: string;
    title: string;
    snippet: string;
  }>;
}

export async function searchMentions(query: string): Promise<ScanResult[]> {
  const apiKey = process.env.GOOGLE_API_KEY;
  const cseId = process.env.GOOGLE_CSE_ID;

  if (!apiKey || !cseId) {
    console.warn("Google Search API not configured, returning empty results");
    return [];
  }

  const results: ScanResult[] = [];
  const maxPages = 3;

  for (let page = 0; page < maxPages; page++) {
    const startIndex = page * 10 + 1;
    const url = new URL("https://www.googleapis.com/customsearch/v1");
    url.searchParams.set("key", apiKey);
    url.searchParams.set("cx", cseId);
    url.searchParams.set("q", `"${query}"`);
    url.searchParams.set("start", String(startIndex));

    const response = await fetch(url.toString());
    if (!response.ok) break;

    const data: GoogleSearchResponse = await response.json();
    if (!data.items?.length) break;

    for (const item of data.items) {
      results.push({
        url: item.link,
        title: item.title,
        snippet: item.snippet,
        source: new URL(item.link).hostname,
      });
    }
  }

  return results;
}
