import BookingsTable from "@/components/tables/BookingsTable";

const MyBookings = () => {
  const bookings = [
    {
      _id: "1",
      user: { name: "Rahul" },
      hotel: { name: "Ocean Breeze Resort" },
      startDate: new Date(),
      endDate: new Date(),
      totalPrice: 9000,
      status: "confirmed",
    },
    {
      _id: "2",
      user: { name: "Sneha" },
      hotel: { name: "Mountain View Inn" },
      startDate: new Date(),
      endDate: new Date(),
      totalPrice: 12000,
      status: "cancelled",
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">My Bookings</h2>

      <BookingsTable
        bookings={bookings}
        onView={(booking) => console.log("View", booking)}
        onCancel={(booking) => console.log("Cancel", booking)}
      />
    </div>
  );
};

export default MyBookings;
