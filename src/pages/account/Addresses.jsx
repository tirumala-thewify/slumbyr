import { MapPin, Pencil, Plus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import AccountEmptyState from "../../components/account/AccountEmptyState";
import { mockAddresses } from "../../data/customerMockData";

const KEY = "slumbyr_customer_addresses";
const blank = {
  label: "Home",
  fullName: "",
  phone: "",
  line1: "",
  line2: "",
  city: "",
  region: "",
  postalCode: "",
  country: "United Kingdom",
  isDefault: false,
};
const read = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? mockAddresses;
  } catch {
    return mockAddresses;
  }
};

export default function Addresses() {
  const [addresses, setAddresses] = useState(read);
  const [editing, setEditing] = useState(null);
  const [confirming, setConfirming] = useState(null);
  const [message, setMessage] = useState("");
  useEffect(
    () => localStorage.setItem(KEY, JSON.stringify(addresses)),
    [addresses],
  );
  useEffect(() => {
    if (!editing && !confirming) return;
    const escape = (event) => {
      if (event.key === "Escape") {
        setEditing(null);
        setConfirming(null);
      }
    };
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [editing, confirming]);
  const save = (address) => {
    const exists = addresses.some((item) => item.id === address.id);
    let next = exists
      ? addresses.map((item) => (item.id === address.id ? address : item))
      : [...addresses, { ...address, id: `address-${Date.now()}` }];
    if (address.isDefault)
      next = next.map((item) => ({
        ...item,
        isDefault: item.id === address.id || (!exists && item === next.at(-1)),
      }));
    if (!next.some((item) => item.isDefault) && next.length)
      next[0] = { ...next[0], isDefault: true };
    setAddresses(next);
    setEditing(null);
    setMessage(exists ? "Address updated." : "Address added.");
  };
  const remove = () => {
    const next = addresses.filter((item) => item.id !== confirming.id);
    if (next.length && confirming.isDefault)
      next[0] = { ...next[0], isDefault: true };
    setAddresses(next);
    setConfirming(null);
    setMessage("Address removed.");
  };
  return (
    <div className="account-page">
      <div className="account-page__heading">
        <div>
          <p className="eyebrow">Delivery details</p>
          <h1>Addresses</h1>
          <p className="account-lead">
            Save addresses to make checkout simpler.
          </p>
        </div>
        {addresses.length > 0 && (
          <button
            className="button button-dark"
            onClick={() => setEditing({ ...blank })}
          >
            <Plus /> Add New Address
          </button>
        )}
      </div>
      {message && (
        <div className="account-toast" role="status">
          {message}
        </div>
      )}
      {addresses.length ? (
        <div className="address-grid">
          {addresses.map((address) => (
            <article className="address-card" key={address.id}>
              <div className="address-card__heading">
                <h2>{address.label}</h2>
                {address.isDefault && <span>Default</span>}
              </div>
              <address>
                <strong>{address.fullName}</strong>
                <span>{address.line1}</span>
                {address.line2 && <span>{address.line2}</span>}
                <span>
                  {address.city}, {address.region} {address.postalCode}
                </span>
                <span>{address.country}</span>
                <span>{address.phone}</span>
              </address>
              <div>
                <button
                  className="text-button"
                  onClick={() => setEditing({ ...address })}
                >
                  <Pencil /> Edit
                </button>
                <button
                  className="text-button danger"
                  onClick={() => setConfirming(address)}
                >
                  <Trash2 /> Remove
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <AccountEmptyState
          icon={MapPin}
          title="No saved addresses yet."
          action="Add Address"
          onClick={() => setEditing({ ...blank })}
        >
          Add an address to make checkout faster.
        </AccountEmptyState>
      )}
      {editing && (
        <AddressDialog
          initial={editing}
          onClose={() => setEditing(null)}
          onSave={save}
        />
      )}
      {confirming && (
        <div
          className="account-modal"
          role="presentation"
          onMouseDown={(event) =>
            event.target === event.currentTarget && setConfirming(null)
          }
        >
          <div
            className="confirm-card"
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="remove-address-title"
          >
            <h2 id="remove-address-title">Remove this address?</h2>
            <p>This saved address will no longer be available at checkout.</p>
            <div className="form-actions">
              <button className="button" onClick={() => setConfirming(null)}>
                Cancel
              </button>
              <button className="button button-dark" onClick={remove}>
                Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function AddressDialog({ initial, onClose, onSave }) {
  const [values, setValues] = useState(initial);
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
    onSave(values);
  };
  return (
    <div
      className="account-modal"
      role="presentation"
      onMouseDown={(event) => event.target === event.currentTarget && onClose()}
    >
      <form
        className="address-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="address-dialog-title"
        onSubmit={submit}
      >
        <div className="address-dialog__heading">
          <div>
            <p className="eyebrow">Delivery address</p>
            <h2 id="address-dialog-title">
              {initial.id ? "Edit Address" : "Add New Address"}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close address form"
          >
            <X />
          </button>
        </div>
        <div className="form-grid">
          <label>
            Label
            <input
              autoFocus
              name="label"
              required
              value={values.label}
              onChange={update}
            />
          </label>
          <label>
            Full Name
            <input
              name="fullName"
              autoComplete="name"
              required
              value={values.fullName}
              onChange={update}
            />
          </label>
        </div>
        <label>
          Phone
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            value={values.phone}
            onChange={update}
          />
        </label>
        <label>
          Address Line 1
          <input
            name="line1"
            autoComplete="address-line1"
            required
            value={values.line1}
            onChange={update}
          />
        </label>
        <label>
          Address Line 2
          <input
            name="line2"
            autoComplete="address-line2"
            value={values.line2}
            onChange={update}
          />
        </label>
        <div className="form-grid">
          <label>
            City
            <input
              name="city"
              autoComplete="address-level2"
              required
              value={values.city}
              onChange={update}
            />
          </label>
          <label>
            State / Region
            <input
              name="region"
              autoComplete="address-level1"
              required
              value={values.region}
              onChange={update}
            />
          </label>
          <label>
            Postal Code
            <input
              name="postalCode"
              autoComplete="postal-code"
              required
              value={values.postalCode}
              onChange={update}
            />
          </label>
          <label>
            Country
            <input
              name="country"
              autoComplete="country-name"
              required
              value={values.country}
              onChange={update}
            />
          </label>
        </div>
        <label className="terms-check">
          <input
            name="isDefault"
            type="checkbox"
            checked={values.isDefault}
            onChange={update}
          />{" "}
          Set as default address
        </label>
        <div className="form-actions">
          <button type="button" className="button" onClick={onClose}>
            Cancel
          </button>
          <button className="button button-dark">
            {initial.id ? "Save Changes" : "Save Address"}
          </button>
        </div>
      </form>
    </div>
  );
}
