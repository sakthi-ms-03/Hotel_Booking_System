const Footer = () => {
    return (
      <footer className="bg-white border-t border-gray-200 mt-16 text-gray-700">
        {/* ================= TOP SECTION ================= */}
        <div className="max-w-7xl mx-auto px-6 py-12">
          <h3 className="text-lg font-semibold mb-6">
            Inspiration for future getaways
          </h3>
  
          {/* Tabs */}
          <div className="flex flex-wrap gap-6 border-b text-sm mb-8">
            {[
              "Popular",
              "Arts & culture",
              "Beach",
              "Mountains",
              "Outdoors",
              "Things to do",
            ].map((tab, i) => (
              <button
                key={i}
                className={`pb-3 ${
                  i === 0
                    ? "border-b-2 border-black font-semibold"
                    : "text-gray-500 hover:text-black"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
  
          {/* Destination grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-y-6 text-sm">
            {[
              ["Hill Towns", "Nature stays"],
              ["City Breaks", "Apartment stays"],
              ["Beach Escapes", "Resort stays"],
              ["Cultural Cities", "Heritage homes"],
              ["Adventure Spots", "Mountain lodges"],
              ["Luxury Retreats", "Premium villas"],
              ["Forest Cabins", "Eco stays"],
              ["Weekend Trips", "Short stays"],
              ["Island Getaways", "Beach houses"],
              ["Snow Destinations", "Cold climate stays"],
              ["Romantic Places", "Couple friendly"],
              ["Family Trips", "Spacious homes"],
            ].map(([title, sub], i) => (
              <div key={i}>
                <p className="font-medium text-gray-900">{title}</p>
                <p className="text-gray-500">{sub}</p>
              </div>
            ))}
          </div>
        </div>
  
        {/* ================= LINK SECTIONS ================= */}
        <div className="border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
            {/* Support */}
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="hover:underline cursor-pointer">Help Center</li>
                <li className="hover:underline cursor-pointer">Safety information</li>
                <li className="hover:underline cursor-pointer">Cancellation options</li>
                <li className="hover:underline cursor-pointer">Accessibility support</li>
                <li className="hover:underline cursor-pointer">Report an issue</li>
              </ul>
            </div>
  
            {/* Hosting */}
            <div>
              <h4 className="font-semibold mb-4">Hosting</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="hover:underline cursor-pointer">List your property</li>
                <li className="hover:underline cursor-pointer">Host experiences</li>
                <li className="hover:underline cursor-pointer">Responsible hosting</li>
                <li className="hover:underline cursor-pointer">Hosting resources</li>
                <li className="hover:underline cursor-pointer">Community forum</li>
              </ul>
            </div>
  
            {/* Company */}
            <div>
              <h4 className="font-semibold mb-4">XYZ</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="hover:underline cursor-pointer">About us</li>
                <li className="hover:underline cursor-pointer">Careers</li>
                <li className="hover:underline cursor-pointer">Press & media</li>
                <li className="hover:underline cursor-pointer">Investor relations</li>
                <li className="hover:underline cursor-pointer">Sustainability</li>
              </ul>
            </div>
  
            {/* Explore */}
            <div>
              <h4 className="font-semibold mb-4">Explore</h4>
              <ul className="space-y-2 text-gray-600">
                <li className="hover:underline cursor-pointer">Destinations</li>
                <li className="hover:underline cursor-pointer">Unique stays</li>
                <li className="hover:underline cursor-pointer">Travel guides</li>
                <li className="hover:underline cursor-pointer">Seasonal deals</li>
                <li className="hover:underline cursor-pointer">Partner programs</li>
              </ul>
            </div>
          </div>
        </div>
  
        {/* ================= BOTTOM BAR ================= */}
        <div className="border-t border-gray-200">
          <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600 gap-4">
            <div>
              © 2025 <span className="font-semibold">XYZ</span> · Privacy · Terms
            </div>
  
            <div className="flex items-center gap-4">
              <span className="hover:underline cursor-pointer">English (IN)</span>
              <span className="hover:underline cursor-pointer">₹ INR</span>
              <span className="flex gap-3 text-lg">
                <i className="fa-brands fa-facebook hover:text-black cursor-pointer"></i>
                <i className="fa-brands fa-twitter hover:text-black cursor-pointer"></i>
                <i className="fa-brands fa-instagram hover:text-black cursor-pointer"></i>
              </span>
            </div>
          </div>
        </div>
      </footer>
    );
  };
  
  export default Footer;
  