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
    return NextResponse.json({ error: "Service unavailable" }, { status: 503 });
  }
  try {
    const body = await req.json();
    const { name, email, phone, message, service_type, source_page } = body;
    if (!name || !email) {
      return NextResponse.json({ error: "Name and email are required" }, { status: 400 });
    }
    const ip = req.headers.get("x-forwarded-for")?.split(",")[0] || req.headers.get("x-real-ip") || null;
    const userAgent = req.headers.get("user-agent") || null;

    const { error } = await supabase.from("enquiries").insert({
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      phone: phone ? String(phone).trim() : null,
      message: message ? String(message).trim() : null,
      service_type: service_type || null,
      source_page: source_page || null,
      ip,
      user_agent: userAgent,
    });

    if (error) throw error;

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Enquiry API error:", e);
    return NextResponse.json({ error: "Failed to submit" }, { status: 500 });
  }
}
