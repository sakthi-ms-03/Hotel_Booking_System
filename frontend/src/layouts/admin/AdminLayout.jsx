import { Outlet } from "react-router-dom";
import AdminSidebar from "@/components/sidebar/admin/AdminSidebar";
import AdminNavbar from "@/components/navbar/AdminNavbar";
import styles from "./AdminLayout.module.css";

const AdminLayout = () => {
  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <AdminSidebar />
      </aside>

      {/* Main Content */}
      <div className={styles.main}>
        <AdminNavbar />

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
