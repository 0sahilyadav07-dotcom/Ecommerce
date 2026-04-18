export const CartSidebar = ({
  isOpen,
  onClose,
  cartItems,
  removeFromCart,
  updateQuantity,
}) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = cartItems.length > 0 ? 9.99 : 0;
  const total = (subtotal + shipping).toFixed(2);

  return (
    <div className={`cart-overlay ${isOpen ? "show-cart" : ""}`} onClick={onClose}>
      <aside className="cart-sidebar slide-in-right" onClick={(e) => e.stopPropagation()}>
        <div className="cart-header">
          <h3>Your Cart</h3>
          <button className="close-btn small-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="cart-body">
          {cartItems.length === 0 ? (
            <div className="empty-state left-empty">
              <h4>Your cart is empty</h4>
              <p>Add some products and they’ll appear here.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div className="cart-item" key={item.id}>
                <img src={item.image} alt={item.title} className="cart-item-image" />

                <div className="cart-item-info">
                  <h4>{item.title}</h4>
                  <p>${item.price}</p>

                  <div className="qty-row">
                    <button onClick={() => updateQuantity(item.id, "dec")}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, "inc")}>+</button>
                  </div>
                </div>

                <button
                  className="remove-btn"
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div className="cart-footer-block">
          <div className="cart-total-line">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="cart-total-line">
            <span>Shipping</span>
            <span>${shipping.toFixed(2)}</span>
          </div>
          <div className="cart-total-line grand-total">
            <span>Total</span>
            <span>${total}</span>
          </div>

          <button
            className="product-btn checkout-btn"
            onClick={() => alert("Checkout page coming soon")}
          >
            Checkout
          </button>
        </div>
      </aside>
    </div>
  );
};