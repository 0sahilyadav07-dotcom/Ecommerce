export const WishlistSidebar = ({
  isOpen,
  onClose,
  favoriteItems,
  removeFromWishlist,
  onAddToCart,
}) => {
  return (
    <div className={`cart-overlay ${isOpen ? "show-cart" : ""}`} onClick={onClose}>
      <aside className="cart-sidebar slide-in-right" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Your Wishlist</h3>
          <button className="close-btn small-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="cart-body">
          {favoriteItems.length === 0 ? (
            <p className="empty-cart">Your wishlist is empty.</p>
          ) : (
            favoriteItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} className="cart-item-image" />

                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p>${item.price}</p>
                </div>

                <div className="wishlist-actions">
                  <button className="remove-btn" onClick={() => onAddToCart(item)}>
                    Cart
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
};