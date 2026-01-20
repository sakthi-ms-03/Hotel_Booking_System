import { createContext, useState } from "react";

export const DashboardContext = createContext(null);

export const DashboardProvider = ({ children }) => {
  const [refreshKey, setRefreshKey] = useState(0);
  const [filters, setFilters] = useState({});

  const refreshDashboard = () =>
    setRefreshKey((prev) => prev + 1);

  return (
    <DashboardContext.Provider
      value={{
        refreshKey,
        refreshDashboard,
        filters,
        setFilters,
      }}
    >
      {children}
    </DashboardContext.Provider>
  );
};
