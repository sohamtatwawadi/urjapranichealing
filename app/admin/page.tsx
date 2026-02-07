import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  if (!supabase) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8">
        <p className="text-gray-600">Supabase is not configured. Set env vars and run schema.</p>
      </div>
    );
  }

  const [enquiriesRes, eventsRes] = await Promise.all([
    supabase.from("enquiries").select("id, created_at, name, email, phone, message, source_page").order("created_at", { ascending: false }).limit(50),
    supabase.from("analytics_events").select("id, created_at, event_type, path, referrer").order("created_at", { ascending: false }).limit(100),
  ]);

  const enquiries = enquiriesRes.data ?? [];
  const events = eventsRes.data ?? [];

  const pageViews = events.filter((e) => e.event_type === "page_view").length;
  const contactClicks = events.filter((e) => e.event_type === "contact_click").length;
  const formSubmits = events.filter((e) => e.event_type === "form_submit").length;

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-semibold text-urja-800 mb-8">Dashboard</h1>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
        <div className="bg-white rounded-lg p-4 border border-calm-lavender shadow-soft">
          <p className="text-sm text-gray-500">Page views (last 100)</p>
          <p className="text-2xl font-semibold text-urja-700">{pageViews}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-calm-lavender shadow-soft">
          <p className="text-sm text-gray-500">Contact clicks</p>
          <p className="text-2xl font-semibold text-urja-700">{contactClicks}</p>
        </div>
        <div className="bg-white rounded-lg p-4 border border-calm-lavender shadow-soft">
          <p className="text-sm text-gray-500">Form submits</p>
          <p className="text-2xl font-semibold text-urja-700">{formSubmits}</p>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="text-lg font-semibold text-urja-800 mb-4">Recent Enquiries</h2>
        <div className="bg-white rounded-lg border border-calm-lavender shadow-soft overflow-hidden">
          {enquiries.length === 0 ? (
            <p className="p-6 text-gray-500">No enquiries yet.</p>
          ) : (
            <ul className="divide-y divide-calm-lavender">
              {enquiries.map((e) => (
                <li key={e.id} className="p-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-medium text-urja-800">{e.name}</span>
                    <span className="text-sm text-gray-500">
                      {new Date(e.created_at).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mt-1">{e.email}</p>
                  {e.phone && <p className="text-sm text-gray-600">{e.phone}</p>}
                  {e.message && <p className="text-sm text-gray-600 mt-2">{e.message}</p>}
                  {e.source_page && (
                    <p className="text-xs text-gray-400 mt-1">From: {e.source_page}</p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-lg font-semibold text-urja-800 mb-4">Recent Analytics Events</h2>
        <div className="bg-white rounded-lg border border-calm-lavender shadow-soft overflow-hidden">
          {events.length === 0 ? (
            <p className="p-6 text-gray-500">No events yet.</p>
          ) : (
            <ul className="divide-y divide-calm-lavender max-h-96 overflow-y-auto">
              {events.map((ev) => (
                <li key={ev.id} className="p-3 flex flex-wrap gap-2 items-center text-sm">
                  <span className="font-medium text-urja-700">{ev.event_type}</span>
                  {ev.path && <span className="text-gray-600">{ev.path}</span>}
                  <span className="text-gray-400">
                    {new Date(ev.created_at).toLocaleString()}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
