import { useEffect, useState } from "react";
import PageHeader from "@/admin/components/common/PageHeader";
import Badge from "@/admin/components/common/Badge";
import TableActions from "@/admin/components/common/TableActions";
import HostApproval from "./HostApproval";
import HostDetails from "./HostDetails";

import {
  fetchUsers,
  blockUser,
} from "@/services/admin.service";

const HostsManagement = () => {
  const [hosts, setHosts] = useState([]);
  const [selectedHost, setSelectedHost] = useState(null);
  const [approvalHost, setApprovalHost] = useState(null);
  const [loading, setLoading] = useState(true);

  /* ================= FETCH HOSTS ================= */
  const loadHosts = async () => {
    try {
      setLoading(true);
      const { data } = await fetchUsers();

      const onlyHosts = data
        .filter((u) => u.role === "host")
        .map((host) => ({
          ...host,
          hotels: host.hotelsCount || 0,
          status: host.isHostVerified ? "approved" : "pending",
        }));

      setHosts(onlyHosts);

      // 🔥 REFRESH SELECTED HOST AFTER BLOCK / UNBLOCK
      if (selectedHost) {
        const updated = onlyHosts.find(
          (h) => h._id === selectedHost._id
        );
        setSelectedHost(updated || null);
      }
    } catch (err) {
      console.error("FETCH HOSTS ERROR", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHosts();
  }, []);

  /* ================= BLOCK / UNBLOCK ================= */
  const handleBlockHost = async (id) => {
    try {
      await blockUser(id);
      await loadHosts(); // 🔥 REQUIRED
    } catch (err) {
      console.error("BLOCK HOST ERROR", err);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Hosts"
        subtitle="Manage hotel hosts and verification status"
      />

      <div className="overflow-hidden rounded-xl border bg-white shadow-sm">
        <table className="w-full text-sm">
          <thead className="bg-rose-50">
            <tr>
              <th className="px-5 py-3 text-left">Host</th>
              <th className="px-5 py-3 text-left">Email</th>
              <th className="px-5 py-3 text-left">Hotels</th>
              <th className="px-5 py-3 text-left">Status</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>

          <tbody>
            {!loading &&
              hosts.map((host) => (
                <tr
                  key={host._id}
                  className="border-t hover:bg-rose-50/40 transition"
                >
                  <td className="px-5 py-3 font-medium text-slate-900">
                    {host.name}
                  </td>
                  <td className="px-5 py-3 text-slate-600">
                    {host.email}
                  </td>
                  <td className="px-5 py-3">
                    {host.hotels}
                  </td>
                  <td className="px-5 py-3">
                    <Badge
                      label={host.status}
                      variant={
                        host.status === "approved"
                          ? "success"
                          : "warning"
                      }
                    />
                  </td>
                  <td className="px-5 py-3 text-right">
                    <TableActions
                      onView={() => setSelectedHost(host)}
                      onEdit={
                        host.status === "pending"
                          ? () => setApprovalHost(host)
                          : null
                      }
                      onDelete={() => handleBlockHost(host._id)}
                    />
                  </td>
                </tr>
              ))}

            {loading && (
              <tr>
                <td
                  colSpan="5"
                  className="px-5 py-8 text-center text-slate-400"
                >
                  Loading hosts...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* DRAWERS */}
      <HostApproval
        host={approvalHost}
        onClose={() => {
          setApprovalHost(null);
          loadHosts();
        }}
      />

      <HostDetails
        host={selectedHost}
        onClose={() => setSelectedHost(null)}
        onBlock={handleBlockHost}
      />
    </div>
  );
};

export default HostsManagement;
