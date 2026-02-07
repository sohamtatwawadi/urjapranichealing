import type { Metadata } from "next";
import { Nunito } from "next/font/google";
import "./globals.css";
import { AnalyticsProvider } from "@/components/AnalyticsProvider";

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Urja Pranic Healing | Pranic Healing & Meditation Centre",
  description:
    "Pranic Healing is a no-touch, no-medicine therapy. We help with physical, emotional and psychological wellness. Pune & Chhindwara.",
  openGraph: {
    title: "Urja Pranic Healing",
    description: "Pranic Healing & Meditation Centre – Pune & Chhindwara",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={nunito.variable}>
      <body className="min-h-screen flex flex-col font-sans bg-calm-white text-gray-800">
        <AnalyticsProvider>{children}</AnalyticsProvider>
      </body>
    </html>
  );
}
