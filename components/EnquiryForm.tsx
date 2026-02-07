"use client";

import { useState } from "react";
import { trackEvent } from "@/lib/analytics";

export function EnquiryForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [form, setForm] = useState({ name: "", email: "", phone: "", message: "", service_type: "" });

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    trackEvent("form_start", { payload: { form: "enquiry" } });
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          source_page: typeof window !== "undefined" ? window.location.pathname : "",
        }),
      });
      if (!res.ok) throw new Error(await res.text());
      trackEvent("form_submit", { payload: { form: "enquiry", success: true } });
      setStatus("done");
      setForm({ name: "", email: "", phone: "", message: "", service_type: "" });
    } catch {
      setStatus("error");
      trackEvent("form_submit", { payload: { form: "enquiry", success: false } });
    }
  }

  if (status === "done") {
    return (
      <p className="text-urja-700 font-medium">
        Thank you. We have received your enquiry and will get back to you soon.
      </p>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4 max-w-lg">
      <div>
        <label htmlFor="name" className="block text-sm font-medium text-urja-800 mb-1">
          Name *
        </label>
        <input
          id="name"
          type="text"
          required
          value={form.name}
          onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-calm-lavender bg-white text-gray-800 focus:ring-2 focus:ring-urja-400/50"
        />
      </div>
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-urja-800 mb-1">
          Email *
        </label>
        <input
          id="email"
          type="email"
          required
          value={form.email}
          onChange={(e) => setForm((f) => ({ ...f, email: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-calm-lavender bg-white text-gray-800 focus:ring-2 focus:ring-urja-400/50"
        />
      </div>
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-urja-800 mb-1">
          Phone
        </label>
        <input
          id="phone"
          type="tel"
          value={form.phone}
          onChange={(e) => setForm((f) => ({ ...f, phone: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-calm-lavender bg-white text-gray-800 focus:ring-2 focus:ring-urja-400/50"
        />
      </div>
      <div>
        <label htmlFor="service_type" className="block text-sm font-medium text-urja-800 mb-1">
          Service of interest
        </label>
        <select
          id="service_type"
          value={form.service_type}
          onChange={(e) => setForm((f) => ({ ...f, service_type: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-calm-lavender bg-white text-gray-800 focus:ring-2 focus:ring-urja-400/50"
        >
          <option value="">Select</option>
          <option value="physical">Physical Healing</option>
          <option value="psychological">Psychological Healing</option>
          <option value="relationship">Relationship Healing</option>
          <option value="business">Business / Financial Healing</option>
          <option value="fengshui">Feng Shui</option>
          <option value="facelift">Facelift / Body Sculpting</option>
          <option value="training">Training / Course</option>
          <option value="other">Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="message" className="block text-sm font-medium text-urja-800 mb-1">
          Message
        </label>
        <textarea
          id="message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm((f) => ({ ...f, message: e.target.value }))}
          className="w-full px-3 py-2 rounded-lg border border-calm-lavender bg-white text-gray-800 focus:ring-2 focus:ring-urja-400/50"
        />
      </div>
      {status === "error" && (
        <p className="text-red-600 text-sm">Something went wrong. Please try again or contact us by phone/email.</p>
      )}
      <button
        type="submit"
        disabled={status === "sending"}
        className="px-6 py-3 rounded-lg bg-gold-300 text-urja-900 font-medium hover:bg-gold-200 disabled:opacity-70 transition-colors"
      >
        {status === "sending" ? "Sending…" : "Send Enquiry"}
      </button>
    </form>
  );
}
