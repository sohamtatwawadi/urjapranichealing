import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { session } } = supabase ? await supabase.auth.getSession() : { data: { session: null } };
  const isLogin = typeof window === "undefined" && false; // server: we don't have pathname in layout
  // Middleware already redirects non-auth to /admin/login, so if we're here we're either on login (no session needed) or dashboard (session exists)
  // So we don't redirect in layout; middleware handles it. Just render nav for non-login admin pages.
  return (
    <div className="min-h-screen bg-calm-cream">
      {session && (
        <header className="bg-white border-b border-calm-lavender px-4 py-3">
          <div className="max-w-5xl mx-auto flex items-center justify-between">
            <span className="font-semibold text-urja-800">Urja Admin</span>
            <div className="flex items-center gap-4">
              <Link href="/admin" className="text-sm text-urja-600 hover:text-urja-700">
                Dashboard
              </Link>
              <form action="/api/auth/signout" method="post">
                <button type="submit" className="text-sm text-gray-600 hover:text-gray-800">
                  Sign out
                </button>
              </form>
              <Link href="/" className="text-sm text-urja-600 hover:text-urja-700">
                Site
              </Link>
            </div>
          </div>
        </header>
      )}
      {children}
    </div>
  );
}
