import { useParams } from "react-router-dom";
import ProductForm from "../../../components/admin/products/ProductForm";
import { adminProducts } from "../../../data/adminMockData";
export default function ProductEdit() {
  const { id } = useParams();
  const product =
    adminProducts.find((item) => String(item.id) === id) || adminProducts[0];
  return (
    <>
      <div className="admin-page-heading">
        <div>
          <p className="admin-kicker">Products / {product.name} / Edit</p>
          <h2>Edit {product.name}</h2>
          <p>Update product information and availability.</p>
        </div>
      </div>
      <ProductForm product={product} mode="edit" />
    </>
  );
}
