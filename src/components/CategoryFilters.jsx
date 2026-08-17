import { SlidersHorizontal, X } from "lucide-react";

export default function CategoryFilters({
  open,
  onToggle,
  availability,
  onAvailability,
  support,
  onSupport,
  sort,
  onSort,
  supportOptions,
}) {
  return (
    <div className={`category-filters ${open ? "open" : ""}`}>
      <button
        className="category-filter-toggle"
        onClick={onToggle}
        aria-expanded={open}
        aria-controls="category-filter-controls"
      >
        <SlidersHorizontal />
        Filters {open && <X />}
      </button>
      <div id="category-filter-controls">
        <label>
          Availability
          <select
            value={availability}
            onChange={(event) => onAvailability(event.target.value)}
          >
            <option value="all">All products</option>
            <option value="in-stock">In stock</option>
            <option value="out-of-stock">Out of stock</option>
          </select>
        </label>
        {supportOptions.length > 1 && (
          <label>
            Support Type
            <select
              value={support}
              onChange={(event) => onSupport(event.target.value)}
            >
              <option value="all">All support types</option>
              {supportOptions.map((option) => (
                <option value={option} key={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        )}
        <label className="category-sort">
          Sort by
          <select value={sort} onChange={(event) => onSort(event.target.value)}>
            <option value="featured">Featured</option>
            <option value="price-low">Price: Low to High</option>
            <option value="price-high">Price: High to Low</option>
            <option value="name">Name: A–Z</option>
          </select>
        </label>
      </div>
    </div>
  );
}
