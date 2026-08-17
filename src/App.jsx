import { Navigate, Outlet, Route, Routes, useLocation } from "react-router-dom";
import AnnouncementBar from "./components/AnnouncementBar";
import Header from "./components/Header";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";
import BackToTop from "./components/BackToTop";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import NotFound from "./pages/NotFound";
import CategoryPage from "./pages/CategoryPage";
import ProtectedAdminRoute from "./components/admin/ProtectedAdminRoute";
import AdminLayout from "./components/admin/layout/AdminLayout";
import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import Products from "./pages/admin/products/Products";
import ProductCreate from "./pages/admin/products/ProductCreate";
import ProductEdit from "./pages/admin/products/ProductEdit";
import Categories from "./pages/admin/Categories";
import Inventory from "./pages/admin/Inventory";
import Orders from "./pages/admin/orders/Orders";
import OrderDetail from "./pages/admin/orders/OrderDetail";
import Customers from "./pages/admin/Customers";
import Coupons from "./pages/admin/Coupons";
import Reviews from "./pages/admin/Reviews";
import WebsiteContent from "./pages/admin/WebsiteContent";
import Settings from "./pages/admin/Settings";
import Login from "./pages/account/Login";
import Register from "./pages/account/Register";
import Profile from "./pages/account/Profile";
import Wishlist from "./pages/account/Wishlist";
import CustomerOrders from "./pages/account/Orders";
import CustomerOrderDetail from "./pages/account/OrderDetail";
import Addresses from "./pages/account/Addresses";
import AccountLayout from "./components/account/AccountLayout";
import CustomerProtectedRoute from "./components/account/CustomerProtectedRoute";

function StorefrontLayout() {
  const location = useLocation();
  return (
    <>
      <AnnouncementBar />
      <Header />
      <main className="route-view" key={location.pathname}>
        <Outlet />
      </main>
      <Footer />
      <CartDrawer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route element={<ProtectedAdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="products" element={<Products />} />
          <Route path="products/new" element={<ProductCreate />} />
          <Route path="products/:id/edit" element={<ProductEdit />} />
          <Route path="categories" element={<Categories />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="orders" element={<Orders />} />
          <Route path="orders/:id" element={<OrderDetail />} />
          <Route path="customers" element={<Customers />} />
          <Route path="coupons" element={<Coupons />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="content" element={<WebsiteContent />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Route>
      <Route element={<StorefrontLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/account" element={<AccountLayout />}>
          <Route
            index
            element={
              <CustomerProtectedRoute>
                <Profile />
              </CustomerProtectedRoute>
            }
          />
          <Route path="wishlist" element={<Wishlist />} />
          <Route
            path="orders"
            element={
              <CustomerProtectedRoute>
                <CustomerOrders />
              </CustomerProtectedRoute>
            }
          />
          <Route
            path="orders/:id"
            element={
              <CustomerProtectedRoute>
                <CustomerOrderDetail />
              </CustomerProtectedRoute>
            }
          />
          <Route
            path="addresses"
            element={
              <CustomerProtectedRoute>
                <Addresses />
              </CustomerProtectedRoute>
            }
          />
        </Route>
        <Route path="/products/:slug" element={<ProductDetail />} />
        <Route path="/category/:slug" element={<CategoryPage />} />
        <Route path="/shop" element={<CategoryPage allProducts />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
