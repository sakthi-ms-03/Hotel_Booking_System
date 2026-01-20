// src/dashboards/host/RoomsManagement.jsx

import { useState } from "react";
import { FaPlus, FaBed } from "react-icons/fa";
import RoomsTable from "@/components/tables/RoomsTable";
import AddRoomModal from "@/components/modals/AddRoomModal";

const RoomsManagement = () => {
  const [openAdd, setOpenAdd] = useState(false);

  const rooms = [
    {
      _id: "1",
      name: "Deluxe Room",
      capacity: 2,
      price: 3500,
      status: "Available",
    },
    {
      _id: "2",
      name: "Family Suite",
      capacity: 4,
      price: 6200,
      status: "Occupied",
    },
  ];

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <FaBed className="text-2xl text-indigo-500" />
          <h1 className="text-xl font-semibold">Rooms Management</h1>
        </div>

        <button
          onClick={() => setOpenAdd(true)}
          className="flex items-center gap-2 bg-indigo-500 text-white px-4 py-2 rounded-lg hover:bg-indigo-600"
        >
          <FaPlus />
          Add Room
        </button>
      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Total Rooms</p>
          <p className="text-2xl font-bold">12</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Available</p>
          <p className="text-2xl font-bold text-green-600">7</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Occupied</p>
          <p className="text-2xl font-bold text-red-500">5</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow p-4">
        <RoomsTable rooms={rooms} />
      </div>

      {/* ADD ROOM MODAL */}
      {openAdd && (
        <AddRoomModal onClose={() => setOpenAdd(false)} />
      )}
    </div>
  );
};

export default RoomsManagement;
