const UsersFilters = ({ filters, setFilters }) => {
  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl bg-white p-4 border">
      <input
        type="text"
        placeholder="Search users..."
        value={filters.search}
        onChange={(e) =>
          setFilters({ ...filters, search: e.target.value })
        }
        className="w-64 rounded-lg border px-3 py-2 text-sm focus:ring-2 focus:ring-rose-100 outline-none"
      />

      <select
        value={filters.role}
        onChange={(e) =>
          setFilters({ ...filters, role: e.target.value })
        }
        className="rounded-lg border px-3 py-2 text-sm"
      >
        <option value="">All Roles</option>
        <option value="user">User</option>
        <option value="host">Host</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
};

export default UsersFilters;
