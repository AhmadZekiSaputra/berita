import { NextRequest, NextResponse } from "next/server";
import { getAnalyticsSummary, recordVisit } from "@/lib/analytics";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as { path?: string; referrer?: string };
    const path = body.path || "/";

    recordVisit({
      path,
      userAgent: req.headers.get("user-agent") || "",
      referrer: body.referrer || req.headers.get("referer") || "",
      country: req.headers.get("x-vercel-ip-country") || undefined,
      city: req.headers.get("x-vercel-ip-city") || undefined,
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}

export async function GET() {
  const { totalViews, todayViews } = getAnalyticsSummary();
  return NextResponse.json({ totalViews, todayViews });
}
