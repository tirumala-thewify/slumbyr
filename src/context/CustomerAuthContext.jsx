import { createContext, useContext, useEffect, useState } from "react";
import { mockUser } from "../data/customerMockData";

const SESSION_KEY = "slumbyr_customer_session";
const CustomerAuthContext = createContext(null);

const readSession = () => {
  try {
    return JSON.parse(localStorage.getItem(SESSION_KEY));
  } catch {
    return null;
  }
};

export function CustomerAuthProvider({ children }) {
  const [user, setUser] = useState(readSession);

  useEffect(() => {
    if (user) localStorage.setItem(SESSION_KEY, JSON.stringify(user));
    else localStorage.removeItem(SESSION_KEY);
  }, [user]);

  const login = ({ email }) => {
    const nextUser = { ...mockUser, email };
    setUser(nextUser);
    return nextUser;
  };

  const register = (details) => {
    const nextUser = {
      firstName: details.firstName,
      lastName: details.lastName,
      email: details.email,
      phone: details.phone,
    };
    setUser(nextUser);
    return nextUser;
  };

  const updateProfile = (details) =>
    setUser((current) => ({ ...current, ...details }));

  return (
    <CustomerAuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        login,
        logout: () => setUser(null),
        register,
        updateProfile,
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export const useCustomerAuth = () => useContext(CustomerAuthContext);
