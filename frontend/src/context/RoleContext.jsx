import { createContext, useContext } from "react";
import { AuthContext } from "./AuthContext";

export const RoleContext = createContext(null);

export const RoleProvider = ({ children }) => {
  const { user } = useContext(AuthContext);

  const role = user?.role || null;

  const hasRole = (allowedRoles = []) =>
    role ? allowedRoles.includes(role) : false;

  return (
    <RoleContext.Provider
      value={{
        role,
        hasRole,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
};
