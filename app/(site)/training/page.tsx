import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Urja Training | Pranic Healing Courses",
  description:
    "Learn Pranic Healing at Urja. Harness the energies of nature and the inner power of the soul. Basic and Advanced courses in Pune and Chhindwara.",
};

export default function TrainingPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-urja-800 mb-8">Urja Training</h1>
      <div className="prose prose-lg text-gray-600 max-w-none">
        <p className="leading-relaxed mb-6 italic">
          Every person has the ability to harness the energies of nature and the inner power of
          the soul to mold their life. The spiritual laws of nature offer us that opportunity
          once properly understood and judiciously harnessed. Our journey begins with
          understanding the infinite source of energy we have access to and to utilize this
          energy to mold our physical vitality, our emotional state, our mental attitude and
          eventually our spiritual outlook on life and our purpose in it.
        </p>
        <p className="leading-relaxed mb-8 italic">
          Learning Pranic Healing is like learning to read, or add – at first it seems foreign,
          then it is second nature, and you wonder how you could ever get along without it. After
          some time, one begins to realize what a precious gift Pranic Healing is. Like a fine
          wine, or a friendship, it unfolds revealing ever more subtle expressions of its
          unique genius.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-calm border border-calm-lavender">
            <Image
              src="/training-intro-pranic-healing.png"
              alt="Introduction to Pranic Healing – Urja Pranic Healing & Meditation Centre"
              fill
              className="object-cover"
              quality={95}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
          <div className="relative w-full aspect-[4/3] rounded-lg overflow-hidden shadow-calm border border-calm-lavender">
            <Image
              src="/training-session-indoor.png"
              alt="Pranic Healing training session – instructor and participants"
              fill
              className="object-cover"
              quality={95}
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
