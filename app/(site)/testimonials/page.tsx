import type { Metadata } from "next";
import { TESTIMONIALS } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: "Urja Testimonials | Pranic Healing",
  description: "Testimonials from participants and clients of Urja Pranic Healing and Meditation Centre.",
};

function Stars({ n }: { n: number }) {
  return (
    <span className="text-urja-500 text-lg" aria-label={`${n} stars`}>
      {"★".repeat(n)}{"☆".repeat(5 - n)}
    </span>
  );
}

export default function TestimonialsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-urja-800 mb-4">Urja Testimonials</h1>
      <p className="text-gray-600 mb-12">What our participants and clients say.</p>
      <div className="space-y-8">
        {TESTIMONIALS.map((t) => (
          <article
            key={t.name}
            className="bg-white rounded-lg p-6 border border-calm-lavender shadow-soft"
          >
            <Stars n={t.stars} />
            <h2 className="text-lg font-semibold text-urja-800 mt-2">{t.name}</h2>
            <p className="text-gray-600 mt-2 leading-relaxed">{t.text}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
