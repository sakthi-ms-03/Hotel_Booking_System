import { useEffect, useState } from "react";
import PageHeader from "@/admin/components/common/PageHeader";
import UsersTable from "@/admin/components/tables/UsersTable";
import UsersFilters from "./UsersFilters";
import UsersBulkActions from "./UsersBulkActions";
import UserDetailsDrawer from "./UserDetailsDrawer";
import { deleteUser, fetchUsers } from "@/services/admin.service";



const UsersManagement = () => {
  const [users, setUsers] = useState([]);
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [activeUser, setActiveUser] = useState(null);
  const [filters, setFilters] = useState({ search: "", role: "" });
  const [loading, setLoading] = useState(false);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const { data } = await fetchUsers();
      setUsers(data);
    } catch (err) {
      console.error("FETCH USERS ERROR", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  /* ===== FILTERED USERS ===== */
  const filteredUsers = users.filter((u) => {
    const matchSearch =
      u.name.toLowerCase().includes(filters.search.toLowerCase()) ||
      u.email.toLowerCase().includes(filters.search.toLowerCase());

    const matchRole = filters.role ? u.role === filters.role : true;

    return matchSearch && matchRole;
  });

  const handleDelete = async (user) => {
    if (!window.confirm("Delete this user permanently?")) return;
    await deleteUser(user._id);
    loadUsers();
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Users"
        subtitle="Manage platform users and permissions"
      />

      <UsersFilters filters={filters} setFilters={setFilters} />

      {selectedUsers.length > 0 && (
        <UsersBulkActions
          users={selectedUsers}
          onClear={() => setSelectedUsers([])}
          onSuccess={loadUsers}
        />
      )}

      <UsersTable
        users={filteredUsers}
        loading={loading}
        selected={selectedUsers}
        onSelect={setSelectedUsers}
        onView={setActiveUser}
        onDelete={handleDelete}
      />

      <UserDetailsDrawer
        user={activeUser}
        onClose={() => setActiveUser(null)}
        onUpdated={loadUsers}
      />
    </div>
  );
};

export default UsersManagement;
