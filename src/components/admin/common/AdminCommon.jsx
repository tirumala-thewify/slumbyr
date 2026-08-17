import { Search, ChevronLeft, ChevronRight, Inbox } from "lucide-react";

export function StatCard({ label, value, change, icon: Icon }) {
  return (
    <article className="admin-stat">
      {Icon && <Icon />}
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{change}</small>
    </article>
  );
}

export function StatusBadge({ children }) {
  return (
    <span
      className={`admin-status status-${String(children).toLowerCase().replaceAll(" ", "-")}`}
    >
      <i />
      {children}
    </span>
  );
}

export function SearchFilterBar({
  value,
  onChange,
  placeholder = "Search…",
  children,
}) {
  return (
    <div className="admin-filters">
      <label>
        <span className="sr-only">{placeholder}</span>
        <Search />
        <input
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
        />
      </label>
      {children}
    </div>
  );
}

export function DataTable({
  columns,
  rows,
  renderRow,
  empty = "No records found.",
}) {
  if (!rows.length) return <EmptyState title={empty} />;
  return (
    <div className="admin-table-wrap">
      <table className="admin-table">
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column}>{column}</th>
            ))}
          </tr>
        </thead>
        <tbody>{rows.map(renderRow)}</tbody>
      </table>
    </div>
  );
}

export function Pagination() {
  return (
    <div className="admin-pagination">
      <button aria-label="Previous page">
        <ChevronLeft />
      </button>
      <span>Page 1 of 1</span>
      <button aria-label="Next page">
        <ChevronRight />
      </button>
    </div>
  );
}

export function EmptyState({ title, text = "Try adjusting your filters." }) {
  return (
    <div className="admin-empty">
      <Inbox />
      <h3>{title}</h3>
      <p>{text}</p>
    </div>
  );
}

export function ConfirmDialog({ open, title, text, onCancel, onConfirm }) {
  if (!open) return null;
  return (
    <div
      className="admin-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-title"
    >
      <div>
        <h2 id="confirm-title">{title}</h2>
        <p>{text}</p>
        <div className="admin-modal-actions">
          <button className="admin-button secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="admin-button danger" onClick={onConfirm}>
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
