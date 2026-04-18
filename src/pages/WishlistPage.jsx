export const WishlistPage = ({
  favoriteItems,
  removeFromWishlist,
  onAddToCart,
}) => {
  return (
    <section className="section">
      <div className="container page-section">
        <h1 className="page-title">Your Wishlist</h1>

        {favoriteItems.length === 0 ? (
          <div className="empty-state">
            <h4>Your wishlist is empty</h4>
            <p>Save products and they will appear here.</p>
          </div>
        ) : (
          <div className="page-list">
            {favoriteItems.map((item) => (
              <div className="page-item-card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.title}
                  className="page-item-image"
                />

                <div className="page-item-info">
                  <h4>{item.title}</h4>
                  <p>${item.price}</p>
                </div>

                <div className="wishlist-actions">
                  <button className="remove-btn" onClick={() => onAddToCart(item)}>
                    Add to Cart
                  </button>
                  <button
                    className="remove-btn"
                    onClick={() => removeFromWishlist(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};