import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight, PackageOpen } from "lucide-react";
import { activeCategories, categories } from "../data/categories";
import { products } from "../data/products";
import CategoryFilters from "../components/CategoryFilters";
import ProductCard from "../components/ProductCard";
import Reveal from "../components/Reveal";
import Skeleton from "../components/Skeleton";
import NotFound from "./NotFound";

export default function CategoryPage({ allProducts = false, loading = false }) {
  const { slug } = useParams();
  const category = allProducts
    ? null
    : categories.find((item) => item.slug === slug);
  const [sort, setSort] = useState("featured");
  const [availability, setAvailability] = useState("all");
  const [support, setSupport] = useState("all");
  const [filtersOpen, setFiltersOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug, allProducts]);

  const baseProducts = useMemo(
    () =>
      products.filter(
        (product) =>
          product.status === "active" &&
          (allProducts || product.categorySlug === slug),
      ),
    [allProducts, slug],
  );
  const supportOptions = [
    ...new Set(baseProducts.map((product) => product.tag)),
  ];
  const shownProducts = useMemo(() => {
    const filtered = baseProducts.filter(
      (product) =>
        (availability === "in-stock"
          ? product.stock > 0
          : availability === "out-of-stock"
            ? product.stock === 0
            : true) &&
        (support === "all" || product.tag === support),
    );
    return [...filtered].sort((a, b) =>
      sort === "price-low"
        ? a.price - b.price
        : sort === "price-high"
          ? b.price - a.price
          : sort === "name"
            ? a.name.localeCompare(b.name)
            : a.id - b.id,
    );
  }, [availability, baseProducts, sort, support]);

  if (!allProducts && (!category || category.status !== "active"))
    return <NotFound />;
  const title = allProducts ? "All Products" : category.name;
  const description = allProducts
    ? "Explore the complete Slumbyr sleep collection, thoughtfully designed for better rest."
    : category.description;

  return (
    <div className="category-page">
      <section className="category-hero">
        <div className="wrap">
          <nav aria-label="Breadcrumb">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li aria-current="page">{title}</li>
            </ol>
          </nav>
          <Reveal>
            <p className="eyebrow">Slumbyr collection</p>
            <div className="category-title-row">
              <div>
                <h1>{title}</h1>
                <p>{description}</p>
              </div>
              <strong>
                {baseProducts.length}{" "}
                {baseProducts.length === 1 ? "Product" : "Products"}
              </strong>
            </div>
          </Reveal>
        </div>
      </section>
      {loading ? (
        <section className="category-products wrap">
          <div className="category-skeleton-grid">
            {[1, 2, 3, 4].map((item) => (
              <Skeleton key={item} />
            ))}
          </div>
        </section>
      ) : baseProducts.length ? (
        <section className="category-products wrap">
          <CategoryFilters
            open={filtersOpen}
            onToggle={() => setFiltersOpen((value) => !value)}
            availability={availability}
            onAvailability={setAvailability}
            support={support}
            onSupport={setSupport}
            sort={sort}
            onSort={setSort}
            supportOptions={supportOptions}
          />
          {shownProducts.length ? (
            <div className="product-grid category-product-grid">
              {shownProducts.map((product, index) => (
                <ProductCard
                  product={product}
                  delay={index * 80}
                  variant="collection"
                  key={product.id}
                />
              ))}
            </div>
          ) : (
            <div className="category-filter-empty">
              <p>No products match these filters.</p>
              <button
                className="button button-outline"
                onClick={() => {
                  setAvailability("all");
                  setSupport("all");
                }}
              >
                Clear Filters
              </button>
            </div>
          )}
        </section>
      ) : (
        <CategoryEmptyState category={category} />
      )}
    </div>
  );
}

function CategoryEmptyState({ category }) {
  const alternatives = activeCategories
    .filter((item) => item.slug !== category.slug)
    .slice(0, 3);
  return (
    <>
      <Reveal as="section" className="category-empty wrap">
        <PackageOpen />
        <p className="eyebrow">Coming thoughtfully</p>
        <h2>No products available yet.</h2>
        <p>We’re currently preparing products for this collection.</p>
        <Link className="button button-dark" to="/shop">
          Explore All Products <ArrowRight />
        </Link>
      </Reveal>
      <section className="other-collections wrap">
        <p className="eyebrow">Keep exploring</p>
        <h2>Explore other collections</h2>
        <div>
          {alternatives.map((item) => (
            <Link to={`/category/${item.slug}`} key={item.id}>
              <span>{item.name}</span>
              <ArrowRight />
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
