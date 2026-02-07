import Link from "next/link";

const SERVICES = [
  { title: "All Types of Physical Ailments", href: "/services#physical" },
  { title: "All Types of Psychological Ailments", href: "/services#psychological" },
  { title: "Relationship Healing", href: "/services#relationship" },
  { title: "Financial / Business Healing", href: "/services#business" },
  { title: "Weight Loss & Facial & Facelift", href: "/services#facelift" },
  { title: "Feng Shui", href: "/services#fengshui" },
];

export function ServicesPreview() {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {SERVICES.map((s) => (
        <li key={s.href}>
          <Link
            href={s.href}
            className="block p-4 rounded-lg bg-white border border-calm-lavender shadow-soft hover:border-urja-300 hover:shadow-calm transition-all text-urja-800 font-medium"
          >
            {s.title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
