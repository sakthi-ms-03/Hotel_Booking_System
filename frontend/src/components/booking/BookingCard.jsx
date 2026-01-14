import { useState, useRef, useEffect, useMemo } from "react";
import { DateRange } from "react-date-range";
import { format, differenceInCalendarDays } from "date-fns";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";

const BookingCard = ({ selectedRoom, onReserve, hotelId }) => {
  const [openDate, setOpenDate] = useState(false);
  const [openGuests, setOpenGuests] = useState(false);

  const dateRef = useRef();
  const guestRef = useRef();

  const [dates, setDates] = useState([
    {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
  ]);

  const [guests, setGuests] = useState({
    adult: 1,
    children: 0,
  });

  /* ---------- UNAVAILABLE DATES ---------- */
  const [disabledDates, setDisabledDates] = useState([]);

  useEffect(() => {
    if (
      !selectedRoom?._id ||
      !selectedRoom?.selectedRoomNumbers?.length
    ) {
      setDisabledDates([]);
      return;
    }

    const roomNumber = selectedRoom.selectedRoomNumbers[0];

    fetch(
      `${import.meta.env.VITE_API_BASE_URL}/bookings/unavailable-dates?roomId=${selectedRoom._id}&roomNumber=${roomNumber}`
    )
      .then((res) => res.json())
      .then((dates) => {
        setDisabledDates(dates.map((d) => new Date(d)));
      })
      .catch(() => setDisabledDates([]));
  }, [selectedRoom]);

  /* ---------- PRICE CALCULATION ---------- */
  const nights = useMemo(() => {
    const diff = differenceInCalendarDays(
      dates[0].endDate,
      dates[0].startDate
    );
    return diff > 0 ? diff : 1;
  }, [dates]);

  const roomCount = selectedRoom?.selectedRoomNumbers?.length || 1;
  const pricePerNight = selectedRoom?.price || 0;
  const totalPrice = nights * pricePerNight * roomCount;

  /* ---------- CLOSE DROPDOWNS ---------- */
  useEffect(() => {
    const handler = (e) => {
      if (
        !dateRef.current?.contains(e.target) &&
        !guestRef.current?.contains(e.target)
      ) {
        setOpenDate(false);
        setOpenGuests(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  /* ---------- RESERVE ---------- */
  const handleReserve = () => {
    if (!selectedRoom) return;

    if (!selectedRoom.selectedRoomNumbers?.length) {
      alert("Please select at least one available room number");
      return;
    }

    onReserve({
      roomId: selectedRoom._id,
      roomNumber: selectedRoom.selectedRoomNumbers[0], // ✅ ACTUAL SELECTED
      checkInDate: dates[0].startDate,
      checkOutDate: dates[0].endDate,
      guests: {
        adults: guests.adult,
        children: guests.children,
      },
      totalPrice,
    });
  };

  return (
    <div className="sticky top-24 w-full h-90 max-w-sm rounded-2xl border p-5 shadow-md bg-white relative">
      {/* 🔹 SELECTED ROOM DETAILS */}
      <div className="mb-3 text-sm space-y-1">
        <p className="font-semibold capitalize">
          {selectedRoom?.title || "Room not selected"}
        </p>

        <p className="text-gray-500">
          Rooms:{" "}
          {selectedRoom?.selectedRoomNumbers?.length
            ? selectedRoom.selectedRoomNumbers.join(", ")
            : "—"}
        </p>

        <p className="text-gray-500">
          ₹{pricePerNight || 0} / night
        </p>
      </div>

      {/* PRICE */}
      <h2 className="text-2xl font-semibold mb-4">
        ₹{totalPrice || pricePerNight}
        <span className="text-base font-normal text-gray-500">
          {selectedRoom
            ? ` (${nights} night${nights > 1 ? "s" : ""})`
            : " / night"}
        </span>
      </h2>

      {/* CHECK IN / CHECK OUT */}
      <div className="border rounded-xl overflow-hidden mb-3">
        <div className="grid grid-cols-2">
          <button
            onClick={() => {
              setOpenDate(!openDate);
              setOpenGuests(false);
            }}
            className="p-3 text-left border-r hover:bg-gray-50"
          >
            <p className="text-xs font-semibold">CHECK-IN</p>
            <p className="text-sm">
              {format(dates[0].startDate, "dd MMM yyyy")}
            </p>
          </button>

          <button
            onClick={() => {
              setOpenDate(!openDate);
              setOpenGuests(false);
            }}
            className="p-3 text-left hover:bg-gray-50"
          >
            <p className="text-xs font-semibold">CHECK-OUT</p>
            <p className="text-sm">
              {format(dates[0].endDate, "dd MMM yyyy")}
            </p>
          </button>
        </div>

        {/* GUESTS */}
        <button
          onClick={() => {
            setOpenGuests(!openGuests);
            setOpenDate(false);
          }}
          className="w-full p-3 text-left border-t hover:bg-gray-50 flex justify-between items-center"
        >
          <div>
            <p className="text-xs font-semibold">GUESTS</p>
            <p className="text-sm text-gray-700">
              {guests.adult + guests.children} Guests
            </p>
          </div>

          {selectedRoom?.maxPeople && (
            <span className="text-sm text-gray-500">
              Max {selectedRoom.maxPeople}
            </span>
          )}
        </button>
      </div>

      {/* DATE PICKER */}
      {openDate && (
        <div
          ref={dateRef}
          className="absolute right-full top-0 mr-4 z-50 bg-white shadow-xl rounded-xl"
        >
          <DateRange
            editableDateInputs
            moveRangeOnFirstSelection={false}
            ranges={dates}
            onChange={(item) => setDates([item.selection])}
            minDate={new Date()}
            disabledDates={disabledDates} // ✅ FIXED
          />
        </div>
      )}

      {/* GUEST PICKER */}
      {openGuests && (
        <div
          ref={guestRef}
          className="absolute right-full top-30 mr-4 w-64 bg-white shadow-xl rounded-xl p-4 z-50"
        >
          {[
            { label: "Adults", key: "adult", min: 1 },
            { label: "Children", key: "children", min: 0 },
          ].map((item) => {
            const maxAllowed = selectedRoom?.maxPeople ?? Infinity;
            const totalGuests = guests.adult + guests.children;
            const disableIncrement = totalGuests >= maxAllowed;

            return (
              <div
                key={item.key}
                className="flex items-center justify-between mb-3"
              >
                <span>{item.label}</span>

                <div className="flex items-center gap-3">
                  <button
                    disabled={guests[item.key] <= item.min}
                    onClick={() =>
                      setGuests((prev) => ({
                        ...prev,
                        [item.key]: prev[item.key] - 1,
                      }))
                    }
                    className="w-8 h-8 border rounded-full disabled:opacity-40"
                  >
                    −
                  </button>

                  <span>{guests[item.key]}</span>

                  <button
                    disabled={disableIncrement}
                    onClick={() =>
                      setGuests((prev) => ({
                        ...prev,
                        [item.key]: prev[item.key] + 1,
                      }))
                    }
                    className="w-8 h-8 border rounded-full disabled:opacity-40"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* RESERVE */}
      <button
        onClick={handleReserve}
        className="w-full mt-4 bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-semibold"
      >
        Reserve
      </button>
    </div>
  );
};

export default BookingCard;
