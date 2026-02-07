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
        <ul className="flex flex-wrap gap-6 text-gray-600">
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
            <a
              href="mailto:info@urjapranichealing.in"
              className="text-urja-600 hover:text-urja-700 font-medium"
            >
              info@urjapranichealing.in
            </a>
          </li>
          <li>
            <a
              href="mailto:urjapranichealing@gmail.com"
              className="text-urja-600 hover:text-urja-700 font-medium"
            >
              urjapranichealing@gmail.com
            </a>
          </li>
        </ul>
      </section>

      <section className="bg-calm-cream rounded-lg p-6 md:p-8 border border-calm-lavender">
        <h2 className="text-xl font-semibold text-urja-800 mb-4">Send an Enquiry</h2>
        <EnquiryForm />
      </section>
    </div>
  );
}
