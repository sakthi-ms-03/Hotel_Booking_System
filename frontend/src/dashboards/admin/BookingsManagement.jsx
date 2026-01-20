import BookingsTable from "@/components/tables/BookingsTable";

const BookingsManagement = () => {
  const bookings = [
    {
      _id: "1",
      user: { name: "Alice" },
      hotel: { name: "Ocean View Resort" },
      startDate: new Date(),
      endDate: new Date(),
      totalPrice: 12000,
      status: "confirmed",
    },
    {
      _id: "2",
      user: { name: "Bob" },
      hotel: { name: "Hilltop Inn" },
      startDate: new Date(),
      endDate: new Date(),
      totalPrice: 8000,
      status: "cancelled",
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Bookings Management</h2>

      <BookingsTable
        bookings={bookings}
        onView={(booking) => console.log("View", booking)}
        onCancel={(booking) => console.log("Cancel", booking)}
      />
    </div>
  );
};

export default BookingsManagement;
