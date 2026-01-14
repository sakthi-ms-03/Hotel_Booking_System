import { useContext, useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { FaSearch } from "react-icons/fa";
import { format } from "date-fns";
import { useNavigate } from "react-router-dom";
import DatePicker from "./DatePicker";
import GuestSelector from "./GuestSelector";
import { SearchContext } from "../../context/SearchContext";

const SearchBar = ({ compact = false }) => {
  const navigate = useNavigate();
  const { destination, setDestination, dates, setDates, guests, setGuests } =
    useContext(SearchContext);
  const [openDate, setOpenDate] = useState(false);
  const [openGuests, setOpenGuests] = useState(false);

  const dateRef = useRef(null);
  const guestRef = useRef(null);

  /* ---------- OUTSIDE CLICK ---------- */
  useEffect(() => {
    const handleClick = (e) => {
      if (dateRef.current && !dateRef.current.contains(e.target)) {
        setOpenDate(false);
      }
      if (guestRef.current && !guestRef.current.contains(e.target)) {
        setOpenGuests(false);
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  /* ---------- DATE DISPLAY ---------- */
  const hasSelectedDates =
    dates?.length &&
    dates[0].startDate &&
    dates[0].endDate &&
    dates[0].startDate.getTime() !== dates[0].endDate.getTime();

  const dateText = hasSelectedDates
    ? `${format(dates[0].startDate, "dd MMM")} – ${format(
        dates[0].endDate,
        "dd MMM"
      )}`
    : "Add Dates";

  /* ---------- GUEST DISPLAY ---------- */
  const totalGuests = guests.adults + guests.children;

  const guestText = totalGuests > 0 ? `${totalGuests} Guests` : "Add Guests";

  return (
    <motion.div
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      className={`
    relative mx-auto bg-white rounded-full shadow-md flex items-center
    transition-all duration-300
    ${compact ? "mt-0 max-w-xl scale-95" : "mt-8 max-w-3xl"}
  `}
    >
      {/* DESTINATION */}
      <div
        className="flex-1 px-5 py-3
    rounded-full
    hover:bg-gray-100
    transition-colors duration-200 focus-within:bg-gray-100"
      >
        <p className="text-xs font-semibold text-gray-500">Where</p>
        <input
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
          placeholder="Where to?"
          className="w-full outline-none text-sm"
        />
      </div>

      <div className="w-px h-8 bg-gray-200" />

      {/* DATES */}
      <div
        ref={dateRef}
        className="flex-1 px-5 py-3
        rounded-full
        hover:bg-gray-100
        transition-colors duration-200 focus-within:bg-gray-100"
        onClick={() => {
          setOpenDate(!openDate);
          setOpenGuests(false);
        }}
      >
        <p className="text-xs font-semibold">When</p>
        <p className="text-sm text-gray-600">{dateText}</p>

        {openDate && (
          <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 z-50">
            <DatePicker
              dates={dates}
              setDates={setDates}
              onClose={() => setOpenDate(false)}
            />
          </div>
        )}
      </div>

      <div className="w-px h-8 bg-gray-200" />

      {/* GUESTS */}
      <div
        ref={guestRef}
        className="flex-1 px-5 py-3
        rounded-full
        hover:bg-gray-100
        transition-colors duration-200 focus-within:bg-gray-100"
        onClick={() => {
          setOpenGuests(!openGuests);
          setOpenDate(false);
        }}
      >
        <p className="text-xs font-semibold">Who</p>
        <p className="text-sm text-gray-600">{guestText}</p>

        {openGuests && (
          <div className="absolute top-full right-0 mt-4 z-50">
            <GuestSelector
              guests={guests}
              setGuests={setGuests}
              onClose={() => setOpenGuests(false)}
            />
          </div>
        )}
      </div>

      {/* SEARCH */}
      <button
          onClick={() => {
             const city = destination.trim();
             if (!city || !dates?.[0]?.startDate || !dates?.[0]?.endDate) return;
          
             navigate(
               `/search?city=${encodeURIComponent(city)}&startDate=${dates[0].startDate.toISOString()}&endDate=${dates[0].endDate.toISOString()}&adults=${guests.adults}&children=${guests.children}`
             );
           }}
        className={`
    bg-rose-500 text-white rounded-full mr-2
    hover:bg-rose-600 transition shadow-md
    ${compact ? "p-3" : "p-4"}
  `}
      >
        <FaSearch size={compact ? 14 : 16} />
      </button>
    </motion.div>
  );
};

export default SearchBar;
