import { Navigate, useLocation } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

export default function CustomerProtectedRoute({ children }) {
  const { isAuthenticated } = useCustomerAuth();
  const location = useLocation();
  return isAuthenticated ? (
    children
  ) : (
    <Navigate to="/login" replace state={{ from: location }} />
  );
}
