import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Urja Gallery | Pranic Healing Centre",
  description: "Gallery – Urja Pranic Healing and Meditation Centre, Pune and Chhindwara.",
};

const GALLERY_BASE = "https://d3k88l35vy59af.cloudfront.net/A004/6568";

// Gallery images from https://fabvisitingcard.in/urja-pranic-healing-and-meditation-centre
const GALLERY_IMAGES = [
  `${GALLERY_BASE}/1679908257668.jpg`,
  `${GALLERY_BASE}/1679908257670.jpg`,
  `${GALLERY_BASE}/1679908257671.jpg`,
  `${GALLERY_BASE}/1679908257672.jpg`,
  `${GALLERY_BASE}/1679908257673.jpg`,
  `${GALLERY_BASE}/1679908257674.jpg`,
  `${GALLERY_BASE}/1679908257675.jpg`,
  `${GALLERY_BASE}/1679908257676.jpg`,
  `${GALLERY_BASE}/1679908257677.jpg`,
  `${GALLERY_BASE}/1679908257678.jpg`,
  `${GALLERY_BASE}/1679908257679.jpg`,
  `${GALLERY_BASE}/1679908257680.jpg`,
  `${GALLERY_BASE}/1679908257681.jpg`,
  `${GALLERY_BASE}/1679908257682.jpg`,
  `${GALLERY_BASE}/1679908257683.jpg`,
  `${GALLERY_BASE}/1679908257684.jpg`,
  `${GALLERY_BASE}/1679908257685.jpg`,
  `${GALLERY_BASE}/1679908257686.jpg`,
  `${GALLERY_BASE}/1679908257687.jpg`,
];

export default function GalleryPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-urja-800 mb-4">Urja Gallery</h1>
      <p className="text-gray-600 mb-10">Moments from our centre and workshops.</p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {GALLERY_IMAGES.map((src, i) => (
          <div
            key={i}
            className="relative aspect-square rounded-lg overflow-hidden shadow-soft border border-calm-lavender"
          >
            <Image
              src={src}
              alt="Urja Pranic Healing and Meditation Centre"
              fill
              className="object-cover"
              quality={95}
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
