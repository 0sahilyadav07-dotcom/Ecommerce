import { useState } from "react";

export const Newsletter = ({ onSubscribe }) => {
  const [email, setEmail] = useState("");

  return (
    <section className="section">
      <div className="container newsletter">
        <h3>Subscribe to our newsletter</h3>
        <p>Get updates on new arrivals and exclusive discounts</p>

        <div className="newsletter-form">
          <input
            type="email"
            placeholder="Enter your email"
            className="search-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button
            className="hero-btn primary"
            onClick={() => {
              if (email.trim()) {
                onSubscribe();
                setEmail("");
              }
            }}
          >
            Subscribe
          </button>
        </div>
      </div>
    </section>
  );
};