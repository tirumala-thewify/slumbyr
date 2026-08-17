import { useEffect, useRef, useState } from "react";
import { ImagePlus, X } from "lucide-react";

const slugify = (value) =>
  value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/[\s-]+/g, "-")
    .replace(/^-|-$/g, "");

const emptyCategory = {
  name: "",
  slug: "",
  description: "",
  image: "",
  sortOrder: 1,
  status: "Active",
};

export default function CategoryFormDrawer({
  open,
  category,
  categories,
  onClose,
  onSave,
}) {
  const [form, setForm] = useState(() =>
    category ? { ...category } : emptyCategory,
  );
  const [errors, setErrors] = useState({});
  const [slugEdited, setSlugEdited] = useState(Boolean(category));
  const panel = useRef(null);
  const closeButton = useRef(null);
  const previousFocus = useRef(null);

  useEffect(() => {
    if (!open) return undefined;
    previousFocus.current = document.activeElement;
    closeButton.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        const focusable = panel.current?.querySelectorAll(
          'button,input,textarea,select,[tabindex]:not([tabindex="-1"])',
        );
        if (!focusable?.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        }
        if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.classList.remove("modal-open");
      previousFocus.current?.focus();
    };
  }, [category, onClose, open]);

  if (!open) return null;

  const update = (field, value) => {
    setForm((current) => ({
      ...current,
      [field]: value,
      ...(field === "name" && !slugEdited ? { slug: slugify(value) } : {}),
    }));
    setErrors((current) => ({ ...current, [field]: "" }));
  };

  const chooseImage = (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => update("image", reader.result);
    reader.readAsDataURL(file);
  };

  const submit = (event) => {
    event.preventDefault();
    const nextErrors = {};
    const name = form.name.trim();
    const slug = slugify(form.slug);
    const duplicateName = categories.some(
      (item) =>
        item.id !== category?.id &&
        item.name.trim().toLowerCase() === name.toLowerCase(),
    );
    const duplicateSlug = categories.some(
      (item) =>
        item.id !== category?.id &&
        item.slug.toLowerCase() === slug.toLowerCase(),
    );
    if (!name) nextErrors.name = "Category name is required.";
    else if (duplicateName)
      nextErrors.name = "A category with this name already exists.";
    if (!slug) nextErrors.slug = "Slug is required.";
    else if (duplicateSlug) nextErrors.slug = "This slug is already in use.";
    if (!Number.isFinite(Number(form.sortOrder)) || Number(form.sortOrder) <= 0)
      nextErrors.sortOrder = "Sort order must be a positive number.";
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    onSave({ ...form, name, slug, sortOrder: Number(form.sortOrder) });
  };

  return (
    <div
      className="admin-category-overlay"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <aside
        className="admin-category-drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="category-form-title"
        ref={panel}
      >
        <div className="admin-category-drawer-head">
          <div>
            <p className="admin-kicker">Catalog</p>
            <h2 id="category-form-title">
              {category ? "Edit Category" : "Add Category"}
            </h2>
          </div>
          <button
            ref={closeButton}
            onClick={onClose}
            aria-label="Close category form"
          >
            <X />
          </button>
        </div>
        <form onSubmit={submit} noValidate>
          <div className="admin-category-fields">
            <Field
              label="Category Name"
              required
              error={errors.name}
              id="category-name"
            >
              <input
                id="category-name"
                value={form.name}
                onChange={(event) => update("name", event.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={
                  errors.name ? "category-name-error" : undefined
                }
                autoFocus
              />
            </Field>
            <Field label="Slug" required error={errors.slug} id="category-slug">
              <input
                id="category-slug"
                value={form.slug}
                onChange={(event) => {
                  setSlugEdited(true);
                  update("slug", event.target.value);
                }}
                onBlur={() => update("slug", slugify(form.slug))}
                aria-invalid={Boolean(errors.slug)}
                aria-describedby={
                  errors.slug ? "category-slug-error" : undefined
                }
              />
            </Field>
            <Field label="Description">
              <textarea
                rows="5"
                value={form.description}
                onChange={(event) => update("description", event.target.value)}
              />
            </Field>
            <Field label="Category Image">
              <label className="admin-category-image-picker">
                {form.image ? (
                  <img src={form.image} alt="Category preview" />
                ) : (
                  <ImagePlus />
                )}
                <span>{form.image ? "Replace image" : "Choose image"}</span>
                <input type="file" accept="image/*" onChange={chooseImage} />
              </label>
            </Field>
            <Field
              label="Sort Order"
              required
              error={errors.sortOrder}
              id="category-sort"
            >
              <input
                id="category-sort"
                type="number"
                min="1"
                value={form.sortOrder}
                onChange={(event) => update("sortOrder", event.target.value)}
                aria-invalid={Boolean(errors.sortOrder)}
                aria-describedby={
                  errors.sortOrder ? "category-sort-error" : undefined
                }
              />
            </Field>
            <Field label="Status">
              <select
                value={form.status}
                onChange={(event) => update("status", event.target.value)}
              >
                <option>Active</option>
                <option>Inactive</option>
              </select>
            </Field>
          </div>
          <div className="admin-category-drawer-footer">
            <button
              type="button"
              className="admin-button secondary"
              onClick={onClose}
            >
              Cancel
            </button>
            <button className="admin-button primary">Save Category</button>
          </div>
        </form>
      </aside>
    </div>
  );
}

function Field({ label, required, error, id, children }) {
  return (
    <label className="admin-category-field">
      {label}
      {required && <span aria-hidden="true"> *</span>}
      {children}
      {error && (
        <small id={`${id}-error`} role="alert">
          {error}
        </small>
      )}
    </label>
  );
}
