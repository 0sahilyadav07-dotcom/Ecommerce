import { useNavigate } from "react-router-dom";

export const ProductCard = ({
  product,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
}) => {
  const navigate = useNavigate();

  return (
    <div className="product-card fade-up">
      <button
        className={`favorite-btn ${
          isFavorite(product.id) ? "active-favorite" : ""
        }`}
        onClick={() => onToggleFavorite(product)}
        aria-label="Toggle favorite"
      >
        ♥
      </button>

      <span className="product-badge">{product.badge}</span>
      <span className="discount-strip">{product.discount}% OFF</span>

      <div
        className="product-image-wrap premium-product-image-wrap"
        onClick={() => navigate(`/product/${product.id}`)}
      >
        <img
          src={product.image}
          alt={product.title}
          className="product-image"
        />

        <div className="quick-view-layer">
          <button
            className="quick-view-btn"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/product/${product.id}`);
            }}
          >
            Quick View
          </button>
        </div>
      </div>

      <div className="product-content">
        <p className="product-brand">{product.brand}</p>
        <p className="product-category">{product.category}</p>

        <h4
          className="product-title clickable"
          onClick={() => navigate(`/product/${product.id}`)}
        >
          {product.title}
        </h4>

        <div className="product-rating">
          <span>⭐ {product.rating?.rate}</span>
          <span>({product.rating?.count})</span>
        </div>

        <div className="product-meta">
          <span>{product.delivery}</span>
          <span
            className={
              product.stock === "Low Stock" ? "stock-low" : "stock-ok"
            }
          >
            {product.stock}
          </span>
        </div>

        <div className="product-bottom">
          <div className="price-wrap">
            <p className="product-price">${product.price}</p>
            <p className="old-price">${product.oldPrice}</p>
          </div>

          <button className="product-btn" onClick={() => onAddToCart(product)}>
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};