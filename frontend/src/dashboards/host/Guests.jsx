// src/dashboards/host/Guests.jsx

import { FaUsers } from "react-icons/fa";
import GuestsTable from "@/components/tables/GuestsTable";

const Guests = () => {
  const guests = [
    {
      _id: "1",
      name: "Rahul Sharma",
      room: "Deluxe Room",
      checkIn: "2026-01-18",
      checkOut: "2026-01-20",
      status: "Checked In",
    },
    {
      _id: "2",
      name: "Anita Roy",
      room: "Family Suite",
      checkIn: "2026-01-17",
      checkOut: "2026-01-19",
      status: "Booked",
    },
  ];

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center gap-3">
        <FaUsers className="text-2xl text-blue-500" />
        <h1 className="text-xl font-semibold">Guest Management</h1>
      </div>

      {/* SUMMARY */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Today Check-ins</p>
          <p className="text-2xl font-bold">5</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Currently Staying</p>
          <p className="text-2xl font-bold">18</p>
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <p className="text-sm text-gray-500">Check-outs Today</p>
          <p className="text-2xl font-bold">3</p>
        </div>
      </div>

      {/* TABLE */}
      <div className="bg-white rounded-xl shadow p-4">
        <GuestsTable guests={guests} />
      </div>
    </div>
  );
};

export default Guests;
