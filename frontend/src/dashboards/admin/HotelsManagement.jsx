import HotelsTable from "@/components/tables/HotelsTable";

const HotelsManagement = () => {
  const hotels = [
    {
      _id: "1",
      name: "Ocean View Resort",
      city: "Goa",
      isActive: true,
    },
    {
      _id: "2",
      name: "Hilltop Inn",
      city: "Ooty",
      isActive: false,
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Hotels Management</h2>

      <HotelsTable
        hotels={hotels}
        onView={(hotel) => console.log("View", hotel)}
        onEdit={(hotel) => console.log("Edit", hotel)}
        onDelete={(hotel) => console.log("Delete", hotel)}
      />
    </div>
  );
};

export default HotelsManagement;
