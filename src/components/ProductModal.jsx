export const ProductModal = ({
  product,
  onClose,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
}) => {
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="product-modal zoom-in" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>
          ×
        </button>

        <div className="modal-grid">
          <div className="modal-image-wrap">
            <img
              src={product.image}
              alt={product.title}
              className="modal-image"
            />
          </div>

          <div className="modal-content">
            <p className="product-category">{product.category}</p>
            <h3 className="modal-title">{product.title}</h3>

            <div className="product-rating modal-rating">
              <span>⭐ {product.rating?.rate}</span>
              <span>({product.rating?.count} reviews)</span>
            </div>

            <p className="modal-price">${product.price}</p>
            <p className="modal-description">{product.description}</p>

            <div className="modal-actions">
              <button className="product-btn modal-cart-btn" onClick={() => onAddToCart(product)}>
                Add to Cart
              </button>
              <button
                className={`nav-btn ${isFavorite ? "active-favorite-btn" : ""}`}
                onClick={() => onToggleFavorite(product)}
              >
                {isFavorite ? "Wishlisted" : "Add to Wishlist"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};