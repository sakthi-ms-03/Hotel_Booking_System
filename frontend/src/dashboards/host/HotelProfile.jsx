import {
  FaHotel,
  FaMapMarkerAlt,
  FaStar,
  FaCheckCircle,
} from "react-icons/fa";

const HotelProfile = () => {
  const hotel = {
    name: "Ocean Breeze Resort",
    address: "Goa, Calangute Beach Road",
    description:
      "A luxury beachside resort offering premium rooms, ocean views, modern amenities, and exceptional hospitality.",
    rating: 4.6,
    approved: true,
    active: true,
  };

  return (
    <div className="p-6">
      <div className="bg-white rounded-xl shadow-sm border">
        {/* Header */}
        <div className="border-b p-6">
          <h1 className="text-2xl font-semibold text-gray-900">
            Hotel Profile
          </h1>
          <p className="text-sm text-gray-500 mt-1">
            View and manage your hotel details
          </p>
        </div>

        {/* Content */}
        <div className="p-6 space-y-8">
          {/* Basic Info */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <FaHotel className="text-indigo-600" />
              <h2 className="text-lg font-semibold">Basic Information</h2>
            </div>

            <div className="space-y-2">
              <h3 className="text-xl font-semibold text-gray-900">
                {hotel.name}
              </h3>

              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <FaMapMarkerAlt />
                <span>{hotel.address}</span>
              </div>

              <div className="flex items-center gap-2 text-sm mt-1">
                <FaStar className="text-yellow-500" />
                <span className="font-medium">{hotel.rating}</span>
                <span className="text-gray-500">Guest Rating</span>
              </div>

              <p className="text-gray-600 mt-4 leading-relaxed max-w-3xl">
                {hotel.description}
              </p>
            </div>
          </section>

          {/* Status Section */}
          <section>
            <div className="flex items-center gap-3 mb-4">
              <FaCheckCircle className="text-green-600" />
              <h2 className="text-lg font-semibold">Hotel Status</h2>
            </div>

            <div className="flex gap-4">
              <div className="border rounded-lg p-4 min-w-[180px]">
                <p className="text-sm text-gray-500">Approval Status</p>
                <p
                  className={`mt-2 font-semibold ${
                    hotel.approved
                      ? "text-green-600"
                      : "text-yellow-600"
                  }`}
                >
                  {hotel.approved ? "Approved" : "Pending"}
                </p>
              </div>

              <div className="border rounded-lg p-4 min-w-[180px]">
                <p className="text-sm text-gray-500">Operational Status</p>
                <p
                  className={`mt-2 font-semibold ${
                    hotel.active
                      ? "text-emerald-600"
                      : "text-red-600"
                  }`}
                >
                  {hotel.active ? "Active" : "Inactive"}
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default HotelProfile;
