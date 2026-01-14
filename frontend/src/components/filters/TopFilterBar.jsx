import { FaSlidersH } from "react-icons/fa";
import { useState } from "react";

const AMENITIES = [
  "wifi",
  "parking",
  "pool",
  "ac",
  "restaurant",
];

const TopFilterBar = ({ totalHotels, onApplyFilters }) => {
  const [openFilter, setOpenFilter] = useState(false);
  const [price, setPrice] = useState([500, 5000]);
  const [selectedAmenities, setSelectedAmenities] = useState([]);

  const toggleAmenity = (amenity) => {
    setSelectedAmenities((prev) =>
      prev.includes(amenity)
        ? prev.filter((a) => a !== amenity)
        : [...prev, amenity]
    );
  };

  const applyFilters = () => {
    onApplyFilters({
      minPrice: price[0],
      maxPrice: price[1],
      amenities: selectedAmenities,
    });
    setOpenFilter(false);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-gray-700">
          {totalHotels} homes
        </p>

        <button
          onClick={() => setOpenFilter(!openFilter)}
          className="flex items-center gap-2 px-4 py-2 border rounded-full text-sm hover:bg-gray-100 transition"
        >
          <FaSlidersH size={14} />
          Filters
        </button>
      </div>

      {/* FILTER MODAL */}
      {openFilter && (
        <div className="absolute right-0 mt-4 w-[360px] bg-white border rounded-2xl shadow-xl p-5 z-50">
          {/* PRICE */}
          <h3 className="font-semibold mb-2">Price range</h3>
          <p className="text-sm text-gray-500 mb-3">
            ₹{price[0]} – ₹{price[1]} per night
          </p>

          <input
            type="range"
            min={500}
            max={10000}
            step={500}
            value={price[1]}
            onChange={(e) => setPrice([price[0], Number(e.target.value)])}
            className="w-full mb-4"
          />

          {/* AMENITIES */}
          <h3 className="font-semibold mb-2">Amenities</h3>
          <div className="flex flex-wrap gap-2 mb-5">
            {AMENITIES.map((amenity) => (
              <button
                key={amenity}
                onClick={() => toggleAmenity(amenity)}
                className={`px-3 py-1 rounded-full text-sm border transition ${
                  selectedAmenities.includes(amenity)
                    ? "bg-black text-white border-black"
                    : "bg-white text-gray-700 hover:bg-gray-100"
                }`}
              >
                {amenity}
              </button>
            ))}
          </div>

          {/* ACTIONS */}
          <button
            onClick={applyFilters}
            className="w-full bg-black text-white py-2 rounded-lg text-sm hover:bg-gray-800"
          >
            Apply filters
          </button>
        </div>
      )}
    </div>
  );
};

export default TopFilterBar;
