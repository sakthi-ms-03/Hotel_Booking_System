import { useEffect, useState } from "react";
import PageHeader from "@/admin/components/common/PageHeader";
import BookingsTable from "@/admin/components/tables/BookingsTable";
import BookingDetails from "./BookingDetails";

import API from "@/services/api";

const BookingsManagement = () => {
  const [bookings, setBookings] = useState([]);
  const [activeBooking, setActiveBooking] = useState(null);
  const [loading, setLoading] = useState(false);

  const loadBookings = async () => {
    try {
      setLoading(true);
      const { data } = await API.get("/admin/bookings");
      setBookings(data);
    } catch (err) {
      console.error("FETCH BOOKINGS ERROR", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bookings"
        subtitle="Monitor all platform bookings"
      />

      <BookingsTable
        bookings={bookings}
        loading={loading}
        onView={(booking) => setActiveBooking(booking)}
      />

      {/* DRAWER */}
      <BookingDetails
        booking={activeBooking}
        onClose={() => setActiveBooking(null)}
      />
    </div>
  );
};

export default BookingsManagement;
