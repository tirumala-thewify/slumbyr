import { useCallback, useEffect, useState } from "react";
import { MoreHorizontal, Pencil, Power, Plus } from "lucide-react";
import { categories as mockCategories } from "../../data/adminMockData";
import {
  DataTable,
  StatusBadge,
} from "../../components/admin/common/AdminCommon";
import CategoryFormDrawer from "../../components/admin/categories/CategoryFormDrawer";
import { useAdmin } from "../../context/AdminContext";

const storageKey = "slumbyr_admin_categories";

const loadCategories = () => {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(stored)) return stored;
  } catch {
    // Invalid local data falls back to the centralized mock catalogue.
  }
  return mockCategories.map((category, index) => ({
    ...category,
    id: `category-${index + 1}`,
    image: category.image || "",
  }));
};

export default function Categories() {
  const [rows, setRows] = useState(loadCategories);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const { notify } = useAdmin();
  const closeDrawer = useCallback(() => setDrawerOpen(false), []);

  useEffect(
    () => localStorage.setItem(storageKey, JSON.stringify(rows)),
    [rows],
  );

  const openAdd = () => {
    setEditing(null);
    setDrawerOpen(true);
  };
  const openEdit = (category) => {
    setEditing(category);
    setDrawerOpen(true);
  };
  const saveCategory = (category) => {
    if (editing) {
      setRows((current) =>
        current.map((item) =>
          item.id === editing.id ? { ...category, id: editing.id } : item,
        ),
      );
      notify("Category updated successfully");
    } else {
      setRows((current) => [
        ...current,
        { ...category, id: `category-${Date.now()}` },
      ]);
      notify("Category added successfully");
    }
    closeDrawer();
  };
  const toggleStatus = (category) => {
    const nextStatus = category.status === "Active" ? "Inactive" : "Active";
    setRows((current) =>
      current.map((item) =>
        item.id === category.id ? { ...item, status: nextStatus } : item,
      ),
    );
    notify(
      `Category ${nextStatus === "Active" ? "activated" : "deactivated"} successfully`,
    );
  };

  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Catalog</p>
          <h2>Categories</h2>
          <p>Organise how shoppers discover products.</p>
        </div>
        <button className="admin-button primary" onClick={openAdd}>
          <Plus />
          Add Category
        </button>
      </div>
      <section className="admin-card table-card">
        <DataTable
          columns={[
            "Name",
            "Slug",
            "Description",
            "Status",
            "Sort Order",
            "Actions",
          ]}
          rows={rows}
          renderRow={(row) => (
            <tr key={row.id}>
              <td>
                <div className="admin-category-name">
                  {row.image && <img src={row.image} alt="" />}
                  <b>{row.name}</b>
                </div>
              </td>
              <td>{row.slug}</td>
              <td>{row.description}</td>
              <td>
                <StatusBadge>{row.status}</StatusBadge>
              </td>
              <td>{row.sortOrder}</td>
              <td>
                <details className="admin-action-menu">
                  <summary aria-label={`Actions for ${row.name}`}>
                    <MoreHorizontal />
                  </summary>
                  <div>
                    <button onClick={() => openEdit(row)}>
                      <Pencil />
                      Edit
                    </button>
                    <button onClick={() => toggleStatus(row)}>
                      <Power />
                      {row.status === "Active" ? "Deactivate" : "Activate"}
                    </button>
                  </div>
                </details>
              </td>
            </tr>
          )}
        />
      </section>
      {drawerOpen && (
        <CategoryFormDrawer
          open
          category={editing}
          categories={rows}
          onClose={closeDrawer}
          onSave={saveCategory}
        />
      )}
    </>
  );
}
