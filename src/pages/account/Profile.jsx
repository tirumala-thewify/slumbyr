import { useState } from "react";
import { Heart, MapPin, Package } from "lucide-react";
import { Link } from "react-router-dom";
import { useCustomerAuth } from "../../context/CustomerAuthContext";

export default function Profile() {
  const { user, updateProfile } = useCustomerAuth();
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState(user);
  const [message, setMessage] = useState("");
  const save = (event) => {
    event.preventDefault();
    updateProfile(values);
    setEditing(false);
    setMessage("Profile updated successfully.");
  };
  return (
    <div className="account-page">
      <p className="eyebrow">Welcome home</p>
      <h1>Hello, {user.firstName}</h1>
      <p className="account-lead">
        Manage your details and the things that make sleep simpler.
      </p>
      {message && (
        <div className="account-toast" role="status">
          {message}
        </div>
      )}
      <section className="account-card">
        <div className="account-card__heading">
          <div>
            <h2>Personal Information</h2>
            <p>Your contact details for orders and delivery.</p>
          </div>
          {!editing && (
            <button
              className="text-button"
              onClick={() => {
                setValues(user);
                setEditing(true);
              }}
            >
              Edit Profile
            </button>
          )}
        </div>
        {editing ? (
          <form className="profile-form" onSubmit={save}>
            <div className="form-grid">
              <label>
                First Name
                <input
                  value={values.firstName}
                  required
                  onChange={(e) =>
                    setValues({ ...values, firstName: e.target.value })
                  }
                />
              </label>
              <label>
                Last Name
                <input
                  value={values.lastName}
                  required
                  onChange={(e) =>
                    setValues({ ...values, lastName: e.target.value })
                  }
                />
              </label>
            </div>
            <label>
              Email
              <input
                type="email"
                value={values.email}
                required
                onChange={(e) =>
                  setValues({ ...values, email: e.target.value })
                }
              />
            </label>
            <label>
              Phone
              <input
                type="tel"
                value={values.phone || ""}
                onChange={(e) =>
                  setValues({ ...values, phone: e.target.value })
                }
              />
            </label>
            <div className="form-actions">
              <button
                type="button"
                className="button"
                onClick={() => setEditing(false)}
              >
                Cancel
              </button>
              <button className="button button-dark">Save Changes</button>
            </div>
          </form>
        ) : (
          <dl className="profile-details">
            <div>
              <dt>First Name</dt>
              <dd>{user.firstName}</dd>
            </div>
            <div>
              <dt>Last Name</dt>
              <dd>{user.lastName}</dd>
            </div>
            <div>
              <dt>Email</dt>
              <dd>{user.email}</dd>
            </div>
            <div>
              <dt>Phone</dt>
              <dd>{user.phone || "Not added"}</dd>
            </div>
          </dl>
        )}
      </section>
      <div className="account-shortcuts">
        <Link to="/account/orders">
          <Package />
          <span>
            <strong>My Orders</strong>
            <small>View order history</small>
          </span>
        </Link>
        <Link to="/account/wishlist">
          <Heart />
          <span>
            <strong>Wishlist</strong>
            <small>Your saved comfort</small>
          </span>
        </Link>
        <Link to="/account/addresses">
          <MapPin />
          <span>
            <strong>Addresses</strong>
            <small>Manage delivery details</small>
          </span>
        </Link>
      </div>
    </div>
  );
}
