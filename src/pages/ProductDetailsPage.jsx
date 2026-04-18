import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

export const ProductDetailsPage = ({
  products,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const product = useMemo(() => {
    return products.find((item) => String(item.id) === String(id));
  }, [products, id]);

  const relatedProducts = useMemo(() => {
    if (!product) return [];
    return products
      .filter((item) => item.category === product.category && item.id !== product.id)
      .slice(0, 4);
  }, [products, product]);

  if (!product) {
    return (
      <section className="section">
        <div className="container details-not-found">
          <h2>Product not found</h2>
          <button className="hero-btn primary" onClick={() => navigate("/")}>
            Back to Home
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="section product-details-page">
      <div className="container">
        <button className="back-link-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>

        <div className="details-grid">
          <div className="details-image-wrap">
            <img
              src={product.image}
              alt={product.title}
              className="details-image"
            />
          </div>

          <div className="details-content">
            <p className="product-brand">{product.brand}</p>
            <p className="product-category">{product.category}</p>
            <h1 className="details-title">{product.title}</h1>

            <div className="product-rating details-rating">
              <span>⭐ {product.rating?.rate}</span>
              <span>({product.rating?.count} reviews)</span>
            </div>

            <p className="details-price">${product.price}</p>
            <p className="details-description">{product.description}</p>

            <div className="qty-row details-qty">
              <button onClick={() => setQuantity((q) => Math.max(1, q - 1))}>
                -
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity((q) => q + 1)}>+</button>
            </div>

            <div className="details-actions">
              <button
                className="hero-btn primary"
                onClick={() => {
                  for (let i = 0; i < quantity; i++) onAddToCart(product);
                }}
              >
                Add {quantity} to Cart
              </button>

              <button
                className={`nav-btn ${
                  isFavorite(product.id) ? "active-favorite-btn" : ""
                }`}
                onClick={() => onToggleFavorite(product)}
              >
                {isFavorite(product.id) ? "Wishlisted" : "Add to Wishlist"}
              </button>
            </div>
          </div>
        </div>

        <div className="related-section">
          <h3>Related Products</h3>
          <div className="products-grid">
            {relatedProducts.map((item) => (
              <div className="product-card" key={item.id}>
                <span className="discount-strip">{item.discount}% OFF</span>

                <div
                  className="product-image-wrap"
                  onClick={() => navigate(`/product/${item.id}`)}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="product-image"
                  />
                </div>

                <div className="product-content">
                  <p className="product-brand">{item.brand}</p>
                  <p className="product-category">{item.category}</p>
                  <h4 className="product-title">{item.title}</h4>
                  <p className="product-price">${item.price}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};