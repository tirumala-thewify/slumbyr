import { useEffect, useRef, useState } from "react";
import {
  Heart,
  House,
  LogIn,
  LogOut,
  MapPin,
  Package,
  UserRound,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

export default function AccountDropdown() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const triggerRef = useRef(null);
  const navigate = useNavigate();
  const { user, isAuthenticated, logout } = useCustomerAuth();

  useEffect(() => {
    if (!open) return;
    const close = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
      if (["ArrowDown", "ArrowUp"].includes(event.key)) {
        const items = [
          ...rootRef.current.querySelectorAll("[role='menuitem']"),
        ];
        const index = items.indexOf(document.activeElement);
        const next =
          event.key === "ArrowDown"
            ? (index + 1) % items.length
            : (index - 1 + items.length) % items.length;
        event.preventDefault();
        items[next]?.focus();
      }
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const closeMenu = () => setOpen(false);
  const signOut = () => {
    logout();
    closeMenu();
    navigate("/");
    triggerRef.current?.focus();
  };

  return (
    <div className="account-menu" ref={rootRef}>
      <button
        ref={triggerRef}
        className="account-trigger"
        aria-label="Customer account"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <UserRound />
      </button>
      {open && (
        <div
          className="account-dropdown"
          role="menu"
          aria-label="Customer account menu"
        >
          <div className="account-dropdown__intro">
            <strong>
              {isAuthenticated
                ? `Hello, ${user.firstName}`
                : "Welcome to Slumbyr"}
            </strong>
            <span>
              {isAuthenticated ? "Manage your account" : "Comfort starts here"}
            </span>
          </div>
          {isAuthenticated ? (
            <>
              <Link role="menuitem" to="/account" onClick={closeMenu}>
                <House /> My Profile
              </Link>
              <Link role="menuitem" to="/account/wishlist" onClick={closeMenu}>
                <Heart /> Wishlist
              </Link>
              <Link role="menuitem" to="/account/orders" onClick={closeMenu}>
                <Package /> My Orders
              </Link>
              <Link role="menuitem" to="/account/addresses" onClick={closeMenu}>
                <MapPin /> Addresses
              </Link>
              <hr />
              <button
                role="menuitem"
                className="account-dropdown__action"
                onClick={signOut}
              >
                <LogOut /> Sign Out
              </button>
            </>
          ) : (
            <>
              <Link
                role="menuitem"
                className="account-dropdown__signin"
                to="/login"
                onClick={closeMenu}
              >
                <LogIn /> Sign In
              </Link>
              <Link role="menuitem" to="/register" onClick={closeMenu}>
                <UserRound /> Create Account
              </Link>
              <hr />
              <Link role="menuitem" to="/account/wishlist" onClick={closeMenu}>
                <Heart /> Wishlist
              </Link>
            </>
          )}
        </div>
      )}
    </div>
  );
}
