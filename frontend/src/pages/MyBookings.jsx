import { useEffect, useState } from "react";
import { getMyBookings } from "../services/booking.service";
import BookingItem from "../components/booking/BookingItem";

const MyBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await getMyBookings();
      setBookings(res || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);
  

  if (loading) {
    return <p>Loading bookings...</p>;
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">My Bookings</h1>

      {!Array.isArray(bookings) || bookings.length === 0 ? (
        <p className="text-gray-500">You have no bookings yet.</p>
      ) : (
        bookings.filter(Boolean).map((booking) => (
          <BookingItem
            key={booking._id}
            booking={booking}
            refresh={fetchBookings}
          />
        ))
      )}
    </div>
  );
};

export default MyBookings;
