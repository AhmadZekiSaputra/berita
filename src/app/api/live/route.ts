import { NextResponse } from "next/server";
import { getMatches } from "@/lib/matches";
import { getFootballNews } from "@/lib/news";

export async function GET() {
  const [matches, news] = await Promise.all([
    getMatches(),
    getFootballNews(),
  ]);

  return NextResponse.json({
    updatedAt: new Date().toISOString(),
    matches: matches.slice(0, 12),
    breakingNews: news.slice(0, 8).map((n) => ({
      slug: n.slug,
      title: n.title,
      category: n.category,
    })),
  });
}
