import { useState, useEffect } from "react";

const AddHotelModal = ({ open, onClose, onSubmit }) => {
  const [form, setForm] = useState({
    name: "",
    city: "",
  });

  useEffect(() => {
    if (!open) setForm({ name: "", city: "" });
  }, [open]);

  if (!open) return null;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    onSubmit(form);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h3 className="text-lg font-semibold mb-4">Add Hotel</h3>

        <div className="space-y-3">
          <input
            name="name"
            placeholder="Hotel Name"
            value={form.name}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />

          <input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          />
        </div>

        <div className="mt-6 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 border rounded-lg text-sm"
          >
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm"
          >
            Add Hotel
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddHotelModal;
