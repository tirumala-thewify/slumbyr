import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

export default function Login() {
  const [values, setValues] = useState({
    email: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = useState({});
  const { login, isAuthenticated } = useCustomerAuth();
  const navigate = useNavigate();
  const location = useLocation();
  if (isAuthenticated) return <Navigate to="/account" replace />;

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    if (!values.email) nextErrors.email = "Please enter your email address.";
    else if (!/^\S+@\S+\.\S+$/.test(values.email))
      nextErrors.email = "Enter a valid email address.";
    if (!values.password) nextErrors.password = "Please enter your password.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    login(values);
    navigate(location.state?.from?.pathname || "/account", { replace: true });
  };

  return (
    <section className="auth-page">
      <div
        className="auth-visual"
        role="img"
        aria-label="A calm, beautifully styled Slumbyr bedroom"
      />
      <div className="auth-panel">
        <form className="auth-form" onSubmit={submit} noValidate>
          <Link className="auth-logo" to="/">
            Slumbyr<span>.</span>
          </Link>
          <p className="eyebrow">Your restful space</p>
          <h1>Welcome back</h1>
          <p>Sign in to see your orders, saved products and addresses.</p>
          <label>
            Email
            <input
              type="email"
              autoComplete="email"
              value={values.email}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "login-email-error" : undefined}
              onChange={(event) =>
                setValues({ ...values, email: event.target.value })
              }
            />
            {errors.email && (
              <span id="login-email-error" className="field-error">
                {errors.email}
              </span>
            )}
          </label>
          <label>
            Password
            <input
              type="password"
              autoComplete="current-password"
              value={values.password}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={
                errors.password ? "login-password-error" : undefined
              }
              onChange={(event) =>
                setValues({ ...values, password: event.target.value })
              }
            />
            {errors.password && (
              <span id="login-password-error" className="field-error">
                {errors.password}
              </span>
            )}
          </label>
          <div className="auth-options">
            <label>
              <input
                type="checkbox"
                checked={values.remember}
                onChange={(event) =>
                  setValues({ ...values, remember: event.target.checked })
                }
              />{" "}
              Remember me
            </label>
            <span title="Password reset requires backend integration">
              Forgot password?
            </span>
          </div>
          <button className="button button-dark" type="submit">
            Sign In
          </button>
          <p className="auth-switch">
            Don&apos;t have an account?{" "}
            <Link to="/register">Create account</Link>
          </p>
          <Link className="auth-back" to="/">
            Back to Store
          </Link>
        </form>
      </div>
    </section>
  );
}
