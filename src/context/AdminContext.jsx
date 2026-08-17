import { createContext, useContext, useEffect, useState } from "react";

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [authenticated, setAuthenticated] = useState(
    () => sessionStorage.getItem("slumbyr-admin-auth") === "true",
  );
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2400);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const signIn = () => {
    sessionStorage.setItem("slumbyr-admin-auth", "true");
    setAuthenticated(true);
  };
  const signOut = () => {
    sessionStorage.removeItem("slumbyr-admin-auth");
    setAuthenticated(false);
  };

  return (
    <AdminContext.Provider
      value={{ authenticated, signIn, signOut, notify: setToast }}
    >
      {children}
      {toast && (
        <div className="admin-toast" role="status">
          {toast}
        </div>
      )}
    </AdminContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useAdmin = () => useContext(AdminContext);
