import { useState } from "react";
import { useAdmin } from "../../context/AdminContext";
const fields = {
  General: ["Store Name", "Store Email", "Phone", "WhatsApp"],
  Store: ["Currency", "Timezone", "Store Status"],
  Shipping: ["Default Shipping", "Delivery Notes"],
  Returns: ["Return Period", "Return Policy"],
  Social: ["Instagram", "Facebook", "TikTok"],
  SEO: ["Default Meta Title", "Meta Description"],
};
export default function Settings() {
  const [tab, setTab] = useState("General");
  const { notify } = useAdmin();
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">System</p>
          <h2>Settings</h2>
          <p>Configure store information and policies.</p>
        </div>
        <button
          className="admin-button primary"
          onClick={() => notify("Settings saved")}
        >
          Save Settings
        </button>
      </div>
      <div className="admin-tabs">
        {Object.keys(fields).map((item) => (
          <button
            className={tab === item ? "active" : ""}
            onClick={() => setTab(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <section className="admin-form-card">
        <h3>{tab}</h3>
        <div className="admin-form-grid">
          {fields[tab].map((field, index) => (
            <label
              className={
                field.includes("Policy") ||
                field.includes("Notes") ||
                field.includes("Description")
                  ? "wide"
                  : ""
              }
              key={field}
            >
              {field}
              {field.includes("Policy") ||
              field.includes("Notes") ||
              field.includes("Description") ? (
                <textarea rows="5" />
              ) : (
                <input
                  defaultValue={
                    index === 0 && tab === "General" ? "Slumbyr" : ""
                  }
                />
              )}
            </label>
          ))}
        </div>
      </section>
      <p className="admin-note">
        Payment credentials and other sensitive integrations are intentionally
        excluded from this frontend.
      </p>
    </>
  );
}
