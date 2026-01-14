import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import HotelGallery from "../components/hotel/HotelGallery";
import HotelInfo from "../components/hotel/HotelInfo";
import Amenities from "../components/hotel/Amenities";
import RoomCard from "../components/room/RoomCard";
import BookingCard from "../components/booking/BookingCard";
import Footer from "../components/layout/Footer";
import { createBooking } from "../services/booking.service";


const HotelDetails = () => {
  const { id } = useParams();
  const [hotel, setHotel] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(null);

  const handleReserve = async (bookingData) => {
    try {
      await createBooking(bookingData);
      toast.success("Booking request sent to host");
    } catch (err) {
      toast.error(err.response?.data?.message || "Booking failed");
    }
  };

  const fetchHotel = async () => {
    try {
      const res = await fetch(`http://localhost:8000/api/hotels/${id}`);
      if (!res.ok) throw new Error("Hotel not found");
      const data = await res.json();
      setHotel(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  
  useEffect(() => {
    fetchHotel();
  }, [id]);
  
  useEffect(() => {
    const onFocus = () => {
      fetchHotel();
    };
  
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, [id]);  
    

  if (loading) return <p className="text-center mt-20">Loading...</p>;
  if (error) return <p className="text-center text-red-500">{error}</p>;
  if (!hotel) return null;

  return (
    <div className="max-w-7xl mx-auto px-15 pt-15 space-y-5">
      <div className="flex items-center justify-between gap-4">
        <h1 className="font-semibold text-3xl">{hotel.caption}</h1>

        <div className="flex items-center gap-4 text-sm font-medium">
          <button className="flex items-center gap-2 hover:underline">
            <i className="fa-solid fa-share-nodes"></i>
            Share
          </button>

          <button className="flex items-center gap-2 hover:underline">
            <i className="fa-regular fa-heart"></i>
            Save
          </button>
        </div>
      </div>

      {/* ✅ FIXED IMAGE PATH HANDLING */}
      <HotelGallery images={hotel.images || []} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <HotelInfo hotel={hotel} />
          <Amenities amenities={hotel.amenities || []} />

          <div>
  <h2 className="text-xl font-semibold mb-4">Available rooms</h2>

  {hotel.rooms?.length > 0 ? (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {hotel.rooms.map((room) => (
        <RoomCard
          key={room._id}
          room={room}
          onRoomSelect={setSelectedRoom}
        />
      ))}
    </div>
  ) : (
    <p className="text-gray-500">No rooms available</p>
  )}
</div>

        </div>

        <BookingCard selectedRoom={selectedRoom} hotelId={hotel._id} onReserve={handleReserve} />
      </div>

      <Footer />
    </div>
  );
};

export default HotelDetails;
