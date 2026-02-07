import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  return createClient(url, key);
}

export async function POST(req: NextRequest) {
  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json({ ok: true }); // no-op if no DB
  }
  try {
    const body = await req.json();
    const { event_type, path, referrer, session_id: sessionId, ...payload } = body;
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || null;
    const userAgent = req.headers.get("user-agent") || null;

    const { error } = await supabase.from("analytics_events").insert({
      event_type: event_type || "page_view",
      path: path || null,
      referrer: referrer || null,
      payload: { ...payload, ip, user_agent: userAgent },
      session_id: sessionId,
    });

    if (error) throw error;
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Analytics API error:", e);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
