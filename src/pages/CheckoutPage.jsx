import { useState } from "react";

export const CheckoutPage = ({ cartItems }) => {
  const [placed, setPlaced] = useState(false);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const shipping = cartItems.length > 0 ? 9.99 : 0;
  const total = (subtotal + shipping).toFixed(2);

  if (placed) {
    return (
      <section className="section">
        <div className="container">
          <div className="success-card">
            <h1>Order Placed Successfully 🎉</h1>
            <p>Your order has been placed. This is a frontend demo checkout flow.</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section">
      <div className="container page-section">
        <h1 className="page-title">Checkout</h1>

        <div className="page-grid">
          <div className="summary-card">
            <h3>Shipping Information</h3>

            <div className="auth-form">
              <input className="search-input" type="text" placeholder="Full Name" />
              <input className="search-input" type="email" placeholder="Email Address" />
              <input className="search-input" type="text" placeholder="Phone Number" />
              <input className="search-input" type="text" placeholder="Street Address" />
              <input className="search-input" type="text" placeholder="City" />
              <input className="search-input" type="text" placeholder="ZIP Code" />
            </div>

            <h3 className="checkout-subtitle">Payment Method</h3>
            <div className="payment-options">
              <button className="filter-btn active-filter">Card</button>
              <button className="filter-btn">UPI</button>
              <button className="filter-btn">Cash on Delivery</button>
            </div>
          </div>

          <div className="summary-card">
            <h3>Order Summary</h3>

            <div className="cart-total-line">
              <span>Items</span>
              <span>{cartItems.length}</span>
            </div>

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
              onClick={() => setPlaced(true)}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};