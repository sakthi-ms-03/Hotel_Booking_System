import { Outlet } from "react-router-dom";
import HostSidebar from "@/components/sidebar/host/HostSidebar";
import HostNavbar from "@/components/navbar/HostNavbar";
import styles from "./HostLayout.module.css";

const HostLayout = () => {
  return (
    <div className={styles.layout}>
      {/* Sidebar */}
      <aside className={styles.sidebar}>
        <HostSidebar />
      </aside>

      {/* Main Section */}
      <div className={styles.main}>
        <HostNavbar />

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default HostLayout;
