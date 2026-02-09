import Link from "next/link";
import Image from "next/image";
import { UrjaTips } from "@/components/UrjaTips";
import { ServicesPreview } from "@/components/ServicesPreview";
import { TESTIMONIALS } from "@/lib/testimonials";

function Stars({ n }: { n: number }) {
  return (
    <span className="text-gold-400 text-lg" aria-label={`${n} stars`}>
      {"★".repeat(n)}{"☆".repeat(5 - n)}
    </span>
  );
}

export default function HomePage() {
  return (
    <div>
      <section className="relative bg-gradient-calm py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <h1 className="text-3xl md:text-4xl font-semibold text-urja-800 mb-4 uppercase tracking-wide">
            Urja Pranic Healing and Meditation Centre
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Pranic Healing is an effective no-touch, no-drugs, no-pain therapy based on the
            principles of science and the laws of nature.
          </p>
        </div>
      </section>

      <section className="py-8 bg-calm-cream">
        <div className="max-w-6xl mx-auto px-4">
          <div className="relative w-full aspect-[3/1] max-h-80 rounded-lg overflow-hidden shadow-calm border border-calm-lavender">
            <Image
              src="/home-healing-meditation.png"
              alt="Pranic Healing and meditation session – group healing and energy"
              fill
              className="object-cover"
              priority
              quality={95}
              sizes="(max-width: 1280px) 100vw, 1152px"
            />
          </div>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-urja-800 mb-4">About Urja Pranic Healing</h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            Pranic Healing is an effective no touch, no drugs / medicine and no pain therapy which
            is based upon the principle of science and laws of nature. Grand Master Choa Kok Sui
            is the founder of modern Pranic Healing and Arhatic Yoga.
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            Pranic healing works successfully with conditions ranging from headache, back pain,
            asthma to traumas, phobias, stress, addictions, depressions. We are here to help your
            body, mind and spirit. We dedicate our work to help you live a happy and healthy life.
          </p>
          <div className="mb-6 flex flex-wrap gap-4">
            <div className="w-full max-w-xs aspect-video rounded-lg overflow-hidden border border-calm-lavender shadow-soft">
              <iframe
                src="https://www.youtube.com/embed/xrQvIaxuX3s"
                title="About Urja Pranic Healing"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="w-full max-w-xs aspect-video rounded-lg overflow-hidden border border-calm-lavender shadow-soft">
              <iframe
                src="https://www.youtube.com/embed/hRUuFXspHcc"
                title="Urja Pranic Healing"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
            <div className="w-full max-w-xs aspect-video rounded-lg overflow-hidden border border-calm-lavender shadow-soft">
              <iframe
                src="https://www.youtube.com/embed/Q_33o5x5eBA?start=129"
                title="Urja Pranic Healing"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
          <Link
            href="/about"
            className="inline-flex items-center text-urja-600 font-medium hover:text-urja-700"
          >
            Read More →
          </Link>
        </div>
      </section>

      <section className="py-8 bg-calm-cream border-y border-calm-lavender">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-urja-800 mb-6">Urja Tips</h2>
          <UrjaTips />
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-urja-800 mb-2">Urja Services</h2>
          <p className="text-gray-600 mb-8">
            We offer physical, psychological, relationship, business and lifestyle healing.
          </p>
          <ServicesPreview />
          <div className="mt-8 text-center">
            <Link
              href="/services"
              className="inline-flex items-center text-urja-600 font-medium hover:text-urja-700"
            >
              View all services →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 bg-urja-50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-lg italic text-urja-800 max-w-3xl mx-auto whitespace-nowrap overflow-x-auto">
            &ldquo;The Guru can show the way, but you must walk the Path. You must transform yourself.&rdquo;
          </p>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-urja-800 mb-4">Urja Training</h2>
          <p className="text-gray-600 leading-relaxed mb-4 italic">
            Every person has the ability to harness the energies of nature and the inner power of
            the soul to mold their life. The spiritual laws of nature offer us that opportunity
            once properly understood and judiciously harnessed.
          </p>
          <Link
            href="/training"
            className="inline-flex items-center text-urja-600 font-medium hover:text-urja-700"
          >
            Read More →
          </Link>
        </div>
      </section>

      <section className="py-12 bg-calm-cream">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-urja-800 mb-4">Urja Gallery</h2>
          <p className="text-gray-600 mb-6">Moments from our centre and workshops.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              "https://d3k88l35vy59af.cloudfront.net/A004/6568/1679908257673.jpg",
              "https://d3k88l35vy59af.cloudfront.net/A004/6568/1679908257674.jpg",
              "https://d3k88l35vy59af.cloudfront.net/A004/6568/1679908257675.jpg",
              "https://d3k88l35vy59af.cloudfront.net/A004/6568/1679908257676.jpg",
            ].map((src, i) => (
              <div
                key={i}
                className="relative aspect-square rounded-lg overflow-hidden shadow-calm border border-calm-lavender"
              >
                <Image
                  src={src}
                  alt="Urja Pranic Healing and Meditation Centre"
                  fill
                  className="object-cover"
                  quality={95}
                  sizes="(max-width: 640px) 50vw, 25vw"
                />
              </div>
            ))}
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center text-urja-600 font-medium hover:text-urja-700"
          >
            View Gallery →
          </Link>
        </div>
      </section>

      <section className="py-12 md:py-16">
        <div className="max-w-6xl mx-auto px-4">
          <h2 className="text-2xl font-semibold text-urja-800 mb-4">Urja Testimonials</h2>
          <p className="text-gray-600 mb-8">What our participants and clients say.</p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {TESTIMONIALS.slice(0, 3).map((t) => (
              <article
                key={t.name}
                className="bg-white rounded-lg p-5 border border-calm-lavender shadow-soft"
              >
                <Stars n={t.stars} />
                <h3 className="text-base font-semibold text-urja-800 mt-2">{t.name}</h3>
                <p className="text-gray-600 mt-2 text-sm leading-relaxed line-clamp-3">{t.text}</p>
              </article>
            ))}
          </div>
          <Link
            href="/testimonials"
            className="inline-flex items-center text-urja-600 font-medium hover:text-urja-700"
          >
            View Testimonials →
          </Link>
        </div>
      </section>

      <section className="py-12 bg-urja-100/50">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-gray-600 mb-6">For more information</p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-gold-300 text-urja-900 font-medium hover:bg-gold-200 transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
