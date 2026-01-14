import { createBooking } from "../../services/booking.service";
import { AuthContext } from "../../context/AuthContext";
import { useContext } from "react";
import toast from "react-hot-toast";

const BookingModal = ({ bookingData }) => {
  const { user } = useContext(AuthContext);

  const handleBooking = async () => {
    if (!user) {
      toast.error("Please login to book");
      return;
    }

    try {
      await createBooking(bookingData);
      toast.success("Booking request sent to host");
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    }
  };

  return (
    <button
      onClick={handleBooking}
      className="bg-orange-500 text-white px-4 py-2 rounded-full hover:bg-orange-600 transition"
    >
      Reserve
    </button>
  );
};

export default BookingModal;
