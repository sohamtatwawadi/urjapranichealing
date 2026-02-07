const branches = [
  {
    name: "Baner Branch",
    address: "Flat No 5a, Exclusive Apt, Near Signet Corner, Balewadi Phata, Balewadi, Pune, Maharashtra 411045",
  },
  {
    name: "Chhindwara Branch",
    address: "292, Raj Nagar, Gauraiya road, Chhindwara, Madhya Pradesh 480001",
  },
];

export function Footer() {
  return (
    <footer className="bg-urja-900 text-urja-100 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {branches.map((b) => (
            <div key={b.name}>
              <p className="text-urja-300 text-sm leading-relaxed mb-2">{b.address}</p>
              <h3 className="font-semibold text-urja-200">{b.name}</h3>
            </div>
          ))}
        </div>
        <div className="border-t border-urja-700 pt-6 flex flex-wrap justify-center gap-6 text-sm">
          <a href="tel:+917757012115" className="text-urja-200 hover:text-gold-300 transition-colors">
            7757012115
          </a>
          <a href="tel:+918484029115" className="text-urja-200 hover:text-gold-300 transition-colors">
            8484029115
          </a>
          <a href="mailto:urjapranichealing@gmail.com" className="text-urja-200 hover:text-gold-300 transition-colors">
            urjapranichealing@gmail.com
          </a>
          <a href="mailto:info@urjapranichealing.in" className="text-urja-200 hover:text-gold-300 transition-colors">
            info@urjapranichealing.in
          </a>
        </div>
        <p className="text-center text-urja-300 text-sm mt-6">
          © {new Date().getFullYear()} Urja Pranic Healing. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
