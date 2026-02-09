import type { Metadata } from "next";
import { EnquiryForm } from "@/components/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact Urja | Urja Pranic Healing",
  description:
    "Contact Urja Pranic Healing – Baner (Pune) and Chhindwara branches. Phone, email and enquiry form.",
};

const BANER_MAP =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.508928585927!2d73.77278301537982!3d18.551080673080925!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2bfadcf3686a1%3A0x6a656c16fba111cd!2sUrja+Pranic+Healing+and+Meditation+Centre+(Baner)!5e0!3m2!1sen!2sin!4v1561437153049!5m2!1sen!2sin";
const CHHINDWARA_MAP =
  "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14791.92967782203!2d78.9272938!3d22.050268!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x18c105c431b826ce!2sUrja%20Pranic%20Healing%20and%20Meditation%20Centre!5e0!3m2!1sen!2sin!4v1568701334562!5m2!1sen!2sin";

export default function ContactPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
      <h1 className="text-3xl font-semibold text-urja-800 mb-8">Contact Urja</h1>

      <div className="grid md:grid-cols-2 gap-12 mb-16">
        <section>
          <p className="text-gray-600 mb-2">
            Flat No 5a, Exclusive Apt, Near Signet Corner, Balewadi Phata, Balewadi,
            Pune, Maharashtra 411045.
          </p>
          <h2 className="text-xl font-semibold text-urja-800 mb-4">Baner Branch</h2>
          <div className="aspect-video rounded-lg overflow-hidden border border-calm-lavender">
            <iframe
              src={BANER_MAP}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Urja Pranic Healing Baner"
            />
          </div>
        </section>
        <section>
          <p className="text-gray-600 mb-2">
            292, Raj Nagar, Gauraiya road, Chhindwara, Madhya Pradesh 480001.
          </p>
          <h2 className="text-xl font-semibold text-urja-800 mb-4">Chhindwara Branch</h2>
          <div className="aspect-video rounded-lg overflow-hidden border border-calm-lavender">
            <iframe
              src={CHHINDWARA_MAP}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Urja Pranic Healing Chhindwara"
            />
          </div>
        </section>
      </div>

      <section className="mb-12">
        <h2 className="text-xl font-semibold text-urja-800 mb-4">Telephone & Email</h2>
        <ul className="flex flex-wrap gap-6 text-gray-600 mb-6">
          <li>
            <a href="tel:+918484029115" className="text-urja-600 hover:text-urja-700 font-medium">
              8484029115
            </a>
          </li>
          <li>
            <a href="tel:+917757012115" className="text-urja-600 hover:text-urja-700 font-medium">
              7757012115
            </a>
          </li>
          <li>
            <a href="mailto:urjapranichealing@gmail.com" className="text-urja-600 hover:text-urja-700 font-medium">
              urjapranichealing@gmail.com
            </a>
          </li>
          <li>
            <a href="mailto:tatwawadiseema72@gmail.com" className="text-urja-600 hover:text-urja-700 font-medium">
              tatwawadiseema72@gmail.com
            </a>
          </li>
        </ul>
        <div className="flex flex-wrap gap-6 text-gray-600 items-center">
          <a
            href="https://www.facebook.com/seematatwawadi1"
            target="_blank"
            rel="noopener noreferrer"
            className="text-urja-600 hover:text-urja-700 font-medium inline-flex items-center gap-2"
            aria-label="Facebook"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
            Facebook
          </a>
          <a
            href="https://www.instagram.com/pranic_healing_/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-urja-600 hover:text-urja-700 font-medium inline-flex items-center gap-2"
            aria-label="Instagram"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden>
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            Instagram
          </a>
        </div>
      </section>

      <section className="bg-calm-cream rounded-lg p-6 md:p-8 border border-calm-lavender">
        <h2 className="text-xl font-semibold text-urja-800 mb-4">Send an Enquiry</h2>
        <EnquiryForm />
      </section>
    </div>
  );
}
