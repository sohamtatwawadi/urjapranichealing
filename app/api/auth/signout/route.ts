import { createClient } from "@/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  const url = new URL(req.url);
  return NextResponse.redirect(new URL("/admin/login", url.origin), 302);
}
