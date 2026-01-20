// src/dashboards/host/Availability.jsx

import { useState } from "react";
import { FaCalendarAlt } from "react-icons/fa";
import AvailabilityCalendar from "@/components/cards/AvailabilityCalendar";

const Availability = () => {
  const [selectedRoom, setSelectedRoom] = useState("Deluxe Room");

  return (
    <div className="space-y-6">

      {/* HEADER */}
      <div className="flex items-center gap-3">
        <FaCalendarAlt className="text-2xl text-emerald-500" />
        <h1 className="text-xl font-semibold">Availability & Calendar</h1>
      </div>

      {/* ROOM SELECT */}
      <div className="bg-white p-4 rounded-xl shadow flex flex-col md:flex-row gap-4 items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">Select Room</p>
          <select
            value={selectedRoom}
            onChange={(e) => setSelectedRoom(e.target.value)}
            className="border rounded-lg px-3 py-2 mt-1"
          >
            <option>Deluxe Room</option>
            <option>Family Suite</option>
            <option>Standard Room</option>
          </select>
        </div>

        <div className="flex gap-3">
          <button className="px-4 py-2 rounded-lg bg-red-100 text-red-600 hover:bg-red-200">
            Block Dates
          </button>
          <button className="px-4 py-2 rounded-lg bg-green-100 text-green-600 hover:bg-green-200">
            Open Dates
          </button>
        </div>
      </div>

      {/* CALENDAR */}
      <div className="bg-white p-6 rounded-xl shadow">
        <AvailabilityCalendar room={selectedRoom} />
      </div>
    </div>
  );
};

export default Availability;
