export const CartPage = ({ cartItems, removeFromCart, updateQuantity }) => {
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = cartItems.length > 0 ? 9.99 : 0;
  const total = (subtotal + shipping).toFixed(2);

  return (
    <section className="section">
      <div className="container page-section">
        <h1 className="page-title">Your Cart</h1>

        {cartItems.length === 0 ? (
          <div className="empty-state">
            <h4>Your cart is empty</h4>
            <p>Add products to see them here.</p>
          </div>
        ) : (
          <div className="page-grid">
            <div className="page-list">
              {cartItems.map((item) => (
                <div className="page-item-card" key={item.id}>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="page-item-image"
                  />

                  <div className="page-item-info">
                    <h4>{item.title}</h4>
                    <p>${item.price}</p>

                    <div className="qty-row">
                      <button onClick={() => updateQuantity(item.id, "dec")}>
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, "inc")}>
                        +
                      </button>
                    </div>
                  </div>

                  <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="summary-card">
              <h3>Order Summary</h3>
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

              <button className="product-btn checkout-btn">Checkout</button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};