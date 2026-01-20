import { useState } from "react";
import { FaTimes } from "react-icons/fa";

const AddRoomModal = ({ open, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    roomNumber: "",
    roomType: "",
    price: "",
    capacity: "",
    status: "available",
  });

  if (!open) return null;

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Basic validation
    if (!form.roomNumber || !form.roomType || !form.price) {
      alert("Please fill all required fields");
      return;
    }

    // Send data to parent
    onSubmit?.(form);

    // Reset & close
    setForm({
      roomNumber: "",
      roomType: "",
      price: "",
      capacity: "",
      status: "available",
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border p-6 relative">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
        >
          <FaTimes />
        </button>

        {/* HEADER */}
        <h2 className="text-xl font-semibold text-slate-900 mb-1">
          Add New Room
        </h2>
        <p className="text-sm text-slate-500 mb-6">
          Enter room details to add a new room to your property.
        </p>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* ROOM NUMBER */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Room Number *
            </label>
            <input
              type="text"
              name="roomNumber"
              value={form.roomNumber}
              onChange={handleChange}
              placeholder="e.g. 101"
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* ROOM TYPE */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Room Type *
            </label>
            <select
              name="roomType"
              value={form.roomType}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="">Select type</option>
              <option value="single">Single</option>
              <option value="double">Double</option>
              <option value="deluxe">Deluxe</option>
              <option value="suite">Suite</option>
            </select>
          </div>

          {/* PRICE */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Price per Night (₹) *
            </label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              placeholder="e.g. 2500"
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* CAPACITY */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Capacity
            </label>
            <input
              type="number"
              name="capacity"
              value={form.capacity}
              onChange={handleChange}
              placeholder="e.g. 2"
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          {/* STATUS */}
          <div>
            <label className="block text-sm font-medium text-slate-600 mb-1">
              Status
            </label>
            <select
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="available">Available</option>
              <option value="maintenance">Maintenance</option>
              <option value="blocked">Blocked</option>
            </select>
          </div>

          {/* ACTIONS */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm rounded-lg border text-slate-600 hover:bg-slate-50"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-5 py-2 text-sm rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
            >
              Add Room
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddRoomModal;
