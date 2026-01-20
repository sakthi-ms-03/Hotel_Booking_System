import { useState, useEffect } from "react";

const EditUserModal = ({ open, user, onClose, onSubmit }) => {
  const [role, setRole] = useState("user");

  useEffect(() => {
    if (user) setRole(user.role);
  }, [user]);

  if (!open || !user) return null;

  const handleSubmit = () => {
    onSubmit({ ...user, role });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-lg w-full max-w-md p-6">
        <h3 className="text-lg font-semibold mb-4">Edit User</h3>

        <div className="space-y-3">
          <p className="text-sm text-slate-600">
            {user.name} ({user.email})
          </p>

          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 text-sm"
          >
            <option value="user">User</option>
            <option value="host">Host</option>
            <option value="admin">Admin</option>
          </select>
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
            className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm"
          >
            Update User
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditUserModal;
