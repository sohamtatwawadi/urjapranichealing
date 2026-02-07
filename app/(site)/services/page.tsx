import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Urja Services | Pranic Healing",
  description:
    "Physical healing, psychological healing, relationship healing, business healing, Pranic Feng Shui, facelift and body sculpting at Urja Pranic Healing.",
};

const SERVICES = [
  {
    id: "physical",
    title: "Physical Healing",
    body: "Pranic healing focuses on the subtle energy field that surrounds the physical body. This energy field is composed of chakras, meridians and aura where the dirty disease and used up energy gets embedded. With the use of Basic and Advanced Healing Techniques, we can easily remove these energies and replace them with fresh, healthy cosmic prana. It has significant impact on physical health. The removal of disease energy can immensely improve the overall health of a person and has preventive effects too.",
  },
  {
    id: "psychological",
    title: "Psychological Healing",
    body: "Pranic Psychotherapy is one of the most effective energy tools that promote and maintain etheric emotional / mental hygiene. It is excellent in removing negative thought forms, phobia, stress, anxiety etc. from the aura and replacing them with cosmic energy. After this treatment, results can be seen not only on emotional / mental health but also on physical health. The removal of emotional blocks can immensely improve overall health. Moreover Pranic Psychotherapy has long range preventive benefits.",
  },
  {
    id: "relationship",
    title: "Relationship Healing",
    body: "With pranic healing, we can heal any relationship – most importantly husband-wife relationship. The husband or wife at work usually experiences a lot of stress. The spouse upon returning home may release the stress on his or her partner and children. This can result in heated exchange of words and in some cases physical violence, contributing to serious relationship problems. With the help of pranic healing, we are able to reduce or remove stress and tension and produce a feeling of inner-peace, thus enhancing the relationship.",
  },
  {
    id: "business",
    title: "Business / Financial Healing",
    body: '"Kriyashakti" is a Sanskrit word meaning "using the power of thoughts to manifest things in the physical plane". Kriyashakti trains you how to actively create thoughts and emotions that are conducive to attracting prosperity and abundance, and how to avoid creating negative thoughts that manifest difficulties. Like our physical body, our finances and businesses have an energy body with chakras. When the functions of these chakras get disturbed, we face financial or business problems. In financial and business healing, we remove stuck energy from those chakras and give them fresh energy. When chakras work harmoniously, we see results in our finances and businesses.',
  },
  {
    id: "fengshui",
    title: "Pranic Feng Shui",
    body: "As our physical body gets sick, so can our houses and offices. With the use of our hands, we can scan for prosperity and health-giving energies and feel how different directions affect our finances, wallets, checkbooks, different objects and room formations. We ascertain their energies and how energies change by simply changing the direction.",
  },
  {
    id: "facelift",
    title: "Pranic Facelift and Body Sculpting",
    body: "By application of Pranic Healing we help your skin look much younger and pretty. It also helps to lose excess weight and make the body look thinner using the knowledge of subtle energy. Certain colour pranas have the power to disintegrate and remove fat, wrinkles and lines from your system to create a healthier and better looking body. The lines and wrinkles of the face are storehouses of negative and unpleasant feelings and experiences such as anger, fear and grief. When this emotional burden is cleared and released, the face automatically looks younger, brighter and revitalized.",
  },
];

export default function ServicesPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-urja-800 mb-4">Urja Services</h1>
      <p className="text-gray-600 mb-12">
        We offer a range of Pranic Healing services for body, mind, relationships and environment.
      </p>
      <div className="space-y-10">
        {SERVICES.map((s) => (
          <section
            key={s.id}
            id={s.id}
            className="scroll-mt-24 bg-white rounded-lg p-6 md:p-8 border border-calm-lavender shadow-soft"
          >
            <h2 className="text-xl font-semibold text-urja-800 mb-4">{s.title}</h2>
            <p className="text-gray-600 leading-relaxed">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
