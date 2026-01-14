import { useEffect, useState } from "react";
import TopFilterBar from "../components/filters/TopFilterBar";
import HotelCard from "../components/hotel/HotelCard";
import GoogleMap from "../components/map/GoogleMap";
import { searchHotels } from "../services/hotel.service";
import { useSearchParams } from "react-router-dom";

const SearchResults = () => {
  const [hotels, setHotels] = useState([]);
  const [filteredHotels, setFilteredHotels] = useState([]);
  const [loading, setLoading] = useState(true);

  const [searchParams] = useSearchParams();

  const city = searchParams.get("city");
  const startDate = searchParams.get("startDate");
  const endDate = searchParams.get("endDate");
  const adults = searchParams.get("adults");
  const children = searchParams.get("children");

  /* ================= FETCH HOTELS ================= */
  const fetchHotels = async (extraFilters = {}) => {
    if (!city || !startDate || !endDate) return;

    setLoading(true);
    try {
      const res = await searchHotels({
        city: city.trim().toLowerCase(),
        startDate,
        endDate,
        adults,
        children,
        ...extraFilters, // 🔑 price / amenities filters
      });

      const hotelsData = res?.data?.hotels || [];
      setHotels(hotelsData);
      setFilteredHotels(hotelsData);
    } catch (err) {
      console.error(err);
      setHotels([]);
      setFilteredHotels([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= INITIAL LOAD ================= */
  useEffect(() => {
    fetchHotels();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [city, startDate, endDate, adults, children]);

  return (
    <section className="max-w-[1600px] mx-auto px-6 pt-15">
      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-8">
        {/* LEFT */}
        <div>
          {/* 🔥 HOTEL COUNT + FILTER CALLBACK */}
          <TopFilterBar
            totalHotels={filteredHotels.length}
            onApplyFilters={fetchHotels}
          />

          {loading ? (
            <p className="mt-10 text-gray-500">Loading hotels...</p>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel._id} hotel={hotel} />
              ))}
            </div>
          )}
        </div>

        {/* MAP */}
        <div className="hidden lg:block sticky top-28 h-[calc(100vh-140px)]">
          <GoogleMap hotels={filteredHotels} />
        </div>
      </div>
    </section>
  );
};

export default SearchResults;
