import ProductForm from "../../../components/admin/products/ProductForm";
export default function ProductCreate() {
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Products / New</p>
          <h2>Add Product</h2>
          <p>Create a new item for the Slumbyr catalogue.</p>
        </div>
      </div>
      <ProductForm />
    </>
  );
}
