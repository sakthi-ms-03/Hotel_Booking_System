import { useEffect, useRef, useState } from "react";
import { FaChevronRight, FaChevronLeft, FaArrowRight } from "react-icons/fa";
import LocationCard from "./LocationCard";
import { getHotels } from "../../services/hotel.service";

const ROW_COUNT = 5;
const ITEMS_PER_ROW = 8;

const FeaturedLocations = () => {
  const rowRefs = useRef([]);
  const [rows, setRows] = useState([]);

  const IMAGE_BASE_URL = import.meta.env.VITE_STATIC_BASE_URL;

  const scroll = (rowIndex, dir) => {
    rowRefs.current[rowIndex]?.scrollBy({
      left: dir === "right" ? 300 : -300,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const fetchHotels = async () => {
      try {
        const res = await getHotels();
        const hotels = res.data;

        // GROUP BY CITY
        const groupedByCity = hotels.reduce((acc, hotel) => {
          if (!acc[hotel.city]) acc[hotel.city] = [];
          acc[hotel.city].push(hotel);
          return acc;
        }, {});

        // CREATE ROWS
        const formattedRows = Object.values(groupedByCity)
          .slice(0, ROW_COUNT)
          .map((cityHotels) => cityHotels.slice(0, ITEMS_PER_ROW));

        setRows(formattedRows);
      } catch (error) {
        console.error("Failed to fetch approved hotels", error);
      }
    };

    fetchHotels();
  }, []);

  const buildImageUrl = (path) => {
    if (!path) return "/images/placeholder.jpg";
    return `${IMAGE_BASE_URL}/${path}`;
  };

  return (
    <section className="mt-48 relative space-y-10">
      {rows.map((row, rowIndex) => (
        <div key={rowIndex}>
          {/* HEADER */}
          <div className="flex items-center justify-between mb-4">
            <h2 className="flex items-center gap-2 text-xl font-semibold">
              Popular destinations in {row[0]?.city}
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 transition">
                <FaArrowRight size={14} className="text-gray-700" />
              </span>
            </h2>

            <div className="flex gap-2">
              <button
                onClick={() => scroll(rowIndex, "left")}
                className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100"
              >
                <FaChevronLeft size={12} />
              </button>
              <button
                onClick={() => scroll(rowIndex, "right")}
                className="w-8 h-8 flex items-center justify-center rounded-full border hover:bg-gray-100"
              >
                <FaChevronRight size={12} />
              </button>
            </div>
          </div>

          {/* SLIDER */}
          <div
            ref={(el) => (rowRefs.current[rowIndex] = el)}
            className="flex gap-4 overflow-x-auto scroll-smooth scrollbar-hide pb-2"
          >
            {row.map((hotel) => (
              <LocationCard
                key={hotel._id}
                id={hotel._id} 
                title={hotel.name}
                subtitle={hotel.city}
                image={buildImageUrl(hotel.images?.[0])}
                rating={hotel.rating || 4.5}
                isFavorite
              />
            ))}
          </div>
        </div>
      ))}
    </section>
  );
};

export default FeaturedLocations;
