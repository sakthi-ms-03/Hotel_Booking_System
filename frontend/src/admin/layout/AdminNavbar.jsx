import GlobalSearch from "./navbar/GlobalSearch";
import Notifications from "./navbar/Notifications";
import QuickActions from "./navbar/QuickActions";
import LanguageSelector from "./navbar/LanguageSelector";
import UserProfileMini from "./navbar/UserProfileMini";

const AdminNavbar = () => {
  return (
    <header
      className="
        sticky top-0 z-30
        h-[72px]
        bg-white/60 backdrop-blur-xl
        shadow-[0_10px_30px_rgba(0,0,0,0.08)]
        flex items-center justify-between
        px-8
      "
    >
      <GlobalSearch />

      <div className="flex items-center gap-4">
        <QuickActions />
        <LanguageSelector />
        <Notifications />
        <UserProfileMini />
      </div>
    </header>
  );
};

export default AdminNavbar;
