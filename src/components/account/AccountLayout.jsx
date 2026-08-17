import { Heart, LogIn, LogOut, MapPin, Package, UserRound } from "lucide-react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

const links = [
  { to: "/account", label: "Profile", icon: UserRound, end: true },
  { to: "/account/orders", label: "Orders", icon: Package },
  { to: "/account/wishlist", label: "Wishlist", icon: Heart },
  { to: "/account/addresses", label: "Addresses", icon: MapPin },
];

export default function AccountLayout() {
  const { isAuthenticated, logout } = useCustomerAuth();
  const navigate = useNavigate();
  return (
    <section className="account-shell wrap">
      <aside className="account-sidebar" aria-label="Account navigation">
        <h2>My Account</h2>
        <nav>
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}>
              <Icon /> {label}
            </NavLink>
          ))}
          {isAuthenticated ? (
            <button
              onClick={() => {
                logout();
                navigate("/");
              }}
            >
              <LogOut /> Sign Out
            </button>
          ) : (
            <NavLink to="/login">
              <LogIn /> Sign In
            </NavLink>
          )}
        </nav>
      </aside>
      <main className="account-main">
        <Outlet />
      </main>
    </section>
  );
}
