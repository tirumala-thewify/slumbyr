import { useState } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

const initial = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
  terms: false,
};

export default function Register() {
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const { register, isAuthenticated } = useCustomerAuth();
  const navigate = useNavigate();
  if (isAuthenticated) return <Navigate to="/account" replace />;
  const update = (event) =>
    setValues({
      ...values,
      [event.target.name]:
        event.target.type === "checkbox"
          ? event.target.checked
          : event.target.value,
    });
  const submit = (event) => {
    event.preventDefault();
    const next = {};
    if (!values.firstName.trim()) next.firstName = "First name is required.";
    if (!values.lastName.trim()) next.lastName = "Last name is required.";
    if (!/^\S+@\S+\.\S+$/.test(values.email))
      next.email = "Enter a valid email address.";
    if (values.password.length < 8)
      next.password = "Use at least 8 characters.";
    if (values.confirmPassword !== values.password)
      next.confirmPassword = "Passwords do not match.";
    if (!values.terms) next.terms = "Please agree before continuing.";
    setErrors(next);
    if (Object.keys(next).length) return;
    register(values);
    navigate("/account");
  };
  const field = (name, label, type = "text", autoComplete) => (
    <label>
      {label}
      <input
        name={name}
        type={type}
        autoComplete={autoComplete}
        value={values[name]}
        onChange={update}
        aria-invalid={Boolean(errors[name])}
        aria-describedby={errors[name] ? `register-${name}-error` : undefined}
      />
      {errors[name] && (
        <span className="field-error" id={`register-${name}-error`}>
          {errors[name]}
        </span>
      )}
    </label>
  );
  return (
    <section className="auth-page auth-page--register">
      <div
        className="auth-visual"
        role="img"
        aria-label="A peaceful Slumbyr bedroom"
      />
      <div className="auth-panel">
        <form className="auth-form" onSubmit={submit} noValidate>
          <Link className="auth-logo" to="/">
            Slumbyr<span>.</span>
          </Link>
          <p className="eyebrow">Join Slumbyr</p>
          <h1>Create your account</h1>
          <p>Keep your comfort choices together in one calm place.</p>
          <div className="form-grid">
            {field("firstName", "First Name", "text", "given-name")}
            {field("lastName", "Last Name", "text", "family-name")}
          </div>
          {field("email", "Email", "email", "email")}
          {field("phone", "Phone", "tel", "tel")}
          <div className="form-grid">
            {field("password", "Password", "password", "new-password")}
            {field(
              "confirmPassword",
              "Confirm Password",
              "password",
              "new-password",
            )}
          </div>
          <label className="terms-check">
            <input
              name="terms"
              type="checkbox"
              checked={values.terms}
              onChange={update}
            />{" "}
            I agree to the Terms &amp; Privacy Policy
          </label>
          {errors.terms && <span className="field-error">{errors.terms}</span>}
          <button className="button button-dark" type="submit">
            Create Account
          </button>
          <p className="auth-switch">
            Already have an account? <Link to="/login">Sign In</Link>
          </p>
        </form>
      </div>
    </section>
  );
}
