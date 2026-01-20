import UsersTable from "@/components/tables/UsersTable";

const UsersManagement = () => {
  const users = [
    {
      _id: "1",
      name: "John Doe",
      email: "john@example.com",
      role: "user",
      createdAt: new Date(),
    },
    {
      _id: "2",
      name: "Admin User",
      email: "admin@example.com",
      role: "admin",
      createdAt: new Date(),
    },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Users Management</h2>

      <UsersTable
        users={users}
        onEdit={(user) => console.log("Edit", user)}
        onDelete={(user) => console.log("Delete", user)}
      />
    </div>
  );
};

export default UsersManagement;
