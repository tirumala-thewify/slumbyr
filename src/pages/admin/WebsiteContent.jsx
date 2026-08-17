import { useState } from "react";
import { websiteContent } from "../../data/adminMockData";
import { useAdmin } from "../../context/AdminContext";
const sections = [
  "Hero",
  "Announcement Bar",
  "Trust Strip",
  "Featured Products",
  "Product Finder",
  "Featured Product Section",
  "Sleep Range",
  "Benefits",
  "Testimonials",
  "Help Section",
  "Footer",
];
export default function WebsiteContent() {
  const [tab, setTab] = useState("Homepage"),
    [content, setContent] = useState(websiteContent);
  const { notify } = useAdmin();
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Website</p>
          <h2>Website Content</h2>
          <p>Manage storefront copy while preserving the approved design.</p>
        </div>
        <button
          className="admin-button primary"
          onClick={() => notify("Website content saved")}
        >
          Save Changes
        </button>
      </div>
      <div className="admin-tabs">
        {["Homepage", "Header", "Footer"].map((item) => (
          <button
            className={tab === item ? "active" : ""}
            onClick={() => setTab(item)}
            key={item}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="admin-content-grid">
        <aside className="admin-card admin-content-nav">
          {sections.map((item) => (
            <a href={`#content-${item.replaceAll(" ", "-")}`} key={item}>
              {item}
            </a>
          ))}
        </aside>
        <div>
          {tab === "Homepage" ? (
            <>
              <section className="admin-form-card" id="content-Hero">
                <h3>Hero</h3>
                <div className="admin-form-grid">
                  <label>
                    Eyebrow
                    <input
                      value={content.heroEyebrow}
                      onChange={(event) =>
                        setContent({
                          ...content,
                          heroEyebrow: event.target.value,
                        })
                      }
                    />
                  </label>
                  <label>
                    CTA Text
                    <input
                      value={content.heroCta}
                      onChange={(event) =>
                        setContent({ ...content, heroCta: event.target.value })
                      }
                    />
                  </label>
                  <label className="wide">
                    Heading
                    <input
                      value={content.heroHeading}
                      onChange={(event) =>
                        setContent({
                          ...content,
                          heroHeading: event.target.value,
                        })
                      }
                    />
                  </label>
                  <label className="wide">
                    Description
                    <textarea
                      rows="4"
                      value={content.heroDescription}
                      onChange={(event) =>
                        setContent({
                          ...content,
                          heroDescription: event.target.value,
                        })
                      }
                    />
                  </label>
                </div>
              </section>
              <section
                className="admin-form-card"
                id="content-Announcement-Bar"
              >
                <h3>Announcement Bar</h3>
                <label>
                  Announcement text
                  <input
                    value={content.announcement}
                    onChange={(event) =>
                      setContent({
                        ...content,
                        announcement: event.target.value,
                      })
                    }
                  />
                </label>
              </section>
              {sections.slice(2, -1).map((item) => (
                <section
                  className="admin-form-card"
                  id={`content-${item.replaceAll(" ", "-")}`}
                  key={item}
                >
                  <h3>{item}</h3>
                  <p>
                    Content fields for this section are ready to connect to the
                    future CMS schema.
                  </p>
                  <button className="admin-button secondary">
                    Manage {item}
                  </button>
                </section>
              ))}
            </>
          ) : (
            <section className="admin-form-card">
              <h3>{tab}</h3>
              <p>
                Manage customer-facing {tab.toLowerCase()} content without
                exposing layout controls.
              </p>
              <label>
                Content
                <textarea rows="6" defaultValue={`Slumbyr ${tab} content`} />
              </label>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
