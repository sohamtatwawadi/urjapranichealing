import type { Metadata } from "next";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: {
    default: "Urja Pranic Healing | Pranic Healing & Meditation Centre",
    template: "%s | Urja Pranic Healing",
  },
  description:
    "Pranic Healing is a no-touch, no-medicine therapy. We help with physical, emotional and psychological wellness. Pune & Chhindwara.",
  openGraph: {
    title: "Urja Pranic Healing",
    description: "Pranic Healing & Meditation Centre – Pune & Chhindwara",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: "Urja Pranic Healing and Meditation Centre",
  description: "Pranic Healing – no touch, no medicine therapy. Physical, emotional and psychological wellness.",
  url: "https://www.urjapranichealing.in",
  telephone: ["+91-7757012115", "+91-8484029115"],
  email: "urjapranichealing@gmail.com",
  address: [
    {
      "@type": "PostalAddress",
      streetAddress: "Flat No 5a, Exclusive Apt, Near Signet Corner, Balewadi Phata, Balewadi",
      addressLocality: "Pune",
      addressRegion: "Maharashtra",
      postalCode: "411045",
    },
    {
      "@type": "PostalAddress",
      streetAddress: "292, Raj Nagar, Gauraiya road",
      addressLocality: "Chhindwara",
      addressRegion: "Madhya Pradesh",
      postalCode: "480001",
    },
  ],
};

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </>
  );
}
