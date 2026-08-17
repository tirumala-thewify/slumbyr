import { useState } from "react";
import { Link, Navigate, useLocation } from "react-router-dom";
import { LockKeyhole } from "lucide-react";
import { useAdmin } from "../../context/AdminContext";

export default function AdminLogin() {
  const { authenticated, signIn } = useAdmin();
  const location = useLocation();
  const [form, setForm] = useState({
    email: "",
    password: "",
    remember: false,
  });
  if (authenticated)
    return <Navigate to={location.state?.from || "/admin"} replace />;
  const submit = (event) => {
    event.preventDefault();
    signIn();
  };
  return (
    <main className="admin-login">
      <section>
        <Link className="admin-login-logo" to="/">
          Slumbyr<span>.</span>
        </Link>
        <p className="admin-kicker">Admin Portal</p>
        <h1>Welcome back</h1>
        <p>Sign in to manage your Slumbyr store.</p>
        <form onSubmit={submit}>
          <label>
            Email address
            <input
              required
              type="email"
              value={form.email}
              onChange={(event) =>
                setForm({ ...form, email: event.target.value })
              }
              placeholder="admin@slumbyr.com"
            />
          </label>
          <label>
            Password
            <input
              required
              type="password"
              value={form.password}
              onChange={(event) =>
                setForm({ ...form, password: event.target.value })
              }
              placeholder="Enter your password"
            />
          </label>
          <label className="admin-check">
            <input
              type="checkbox"
              checked={form.remember}
              onChange={(event) =>
                setForm({ ...form, remember: event.target.checked })
              }
            />
            Remember me
          </label>
          <button className="admin-button primary" type="submit">
            <LockKeyhole />
            Sign In
          </button>
        </form>
        <Link className="admin-back" to="/">
          ← Back to storefront
        </Link>
        <small>Frontend demo: use any valid email and password.</small>
      </section>
    </main>
  );
}
