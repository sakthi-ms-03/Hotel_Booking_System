import { Outlet } from "react-router-dom";

const HostDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <Outlet />
    </div>
  );
};

export default HostDashboard;
