import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About Urja | Urja Pranic Healing",
  description:
    "About Urja Pranic Healing and Meditation Centre. Mrs. Seema Tatwawadi – Certified Pranic Healer, Basic course Instructor, 11+ years experience.",
};

const YOUTUBE_EMBED = "https://www.youtube.com/embed/GqrqF3QZsB8?start=2";
const YOUTUBE_PAGE = "https://www.youtube.com/watch?v=GqrqF3QZsB8&t=2s";
const YOUTUBE_EMBED_2 = "https://www.youtube.com/embed/Q_33o5x5eBA?start=128";
const YOUTUBE_PAGE_2 = "https://www.youtube.com/watch?v=Q_33o5x5eBA&t=128s";

export default function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-urja-800 mb-8 text-center">
        About Urja Pranic Healing
      </h1>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        <div className="prose prose-lg text-gray-600 max-w-none space-y-6">
          <p className="leading-relaxed">
            Pranic Healing was developed by Grand Master Choa Kok Sui and is based on the
            observation that people with less vital energy and contaminated auras tend to be weak
            and sick, while those with more energy and brighter auras are healthier.
          </p>
          <p className="leading-relaxed">
            The &ldquo;Aura&rdquo; is a bright and luminous ball of light. Daily problems such as
            stress, anxiety and frustration can make the aura dim, imbalanced and full of dirty
            energy, leading to physical and psychological discomfort.
          </p>
          <p className="leading-relaxed">
            Pranic Healing is a complementary therapy to medical treatment, not a replacement. It
            deals with the energy body and energy centers (chakras) rather than physical organs,
            based on the principle that the energy body affects the physical body and vice versa.
          </p>
          <p className="leading-relaxed">
            Pranic Healing is practiced in over 120 countries and benefits thousands of people.
            Anyone above 16 years can learn and heal themselves and others using simple techniques.
          </p>
        </div>

        <div className="space-y-3">
          <div className="aspect-video rounded-lg overflow-hidden border border-calm-lavender shadow-calm bg-black">
            <iframe
              src={YOUTUBE_EMBED}
              title="What is Pranic Healing?"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <p className="text-sm text-gray-500 text-center">
            Watch on site or{" "}
            <a
              href={YOUTUBE_PAGE}
              target="_blank"
              rel="noopener noreferrer"
              className="text-urja-600 hover:text-urja-700 font-medium"
            >
              open in YouTube →
            </a>
          </p>
          <div className="aspect-video rounded-lg overflow-hidden border border-calm-lavender shadow-calm bg-black mt-6">
            <iframe
              src={YOUTUBE_EMBED_2}
              title="Pranic Healing – YouTube"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
          <p className="text-sm text-gray-500 text-center mt-3">
            Watch on site or{" "}
            <a
              href={YOUTUBE_PAGE_2}
              target="_blank"
              rel="noopener noreferrer"
              className="text-urja-600 hover:text-urja-700 font-medium"
            >
              open in YouTube →
            </a>
          </p>
        </div>
      </div>

      <div className="mt-12 bg-calm-cream rounded-lg p-6 border border-calm-lavender">
        <h2 className="text-xl font-semibold text-urja-800 mb-6">Our Founder</h2>
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <div className="shrink-0 w-full sm:w-64 mx-auto sm:mx-0">
            <div className="relative w-full aspect-[3/4] max-w-xs mx-auto sm:mx-0">
              <Image
                src="/founder-seema-tatwawadi.png"
                alt="Mrs. Seema Tatwawadi – Founder, Urja Pranic Healing & Meditation Centre"
                fill
                className="object-contain"
                quality={95}
                sizes="(max-width: 640px) 100vw, 256px"
              />
            </div>
          </div>
          <div className="min-w-0 flex-1">
            <p className="leading-relaxed mb-4 text-gray-600">
              Urja Pranic Healing and Meditation Centre is headed by <strong>Mrs. Seema Tatwawadi</strong> –
              a Certified Pranic Healer and licensed Basic course Instructor, creating a meaningful
              learning experience through her deep knowledge of the subject. She also keeps motivating
              by conducting nurturing sessions on various healing-related topics.
            </p>
            <p className="leading-relaxed text-gray-600">
              Seema, an avid reader, also holds a Master&apos;s degree in Mathematics – she is an
              inspiration to many and has been spreading Pranic Healing for more than 11 years now.
              Established in 2020, we stay in touch with our customers and provide transparent,
              ethical service with complete client satisfaction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
