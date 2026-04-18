export const PromoBanner = () => {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="promo-section" id="promo">
      <div className="container promo-banner">
        <div>
          <p className="promo-tag">Special Offer</p>
          <h3>Get up to 40% off on selected collections</h3>
          <p>Fresh deals updated weekly for fashion and electronics.</p>
        </div>

        <button className="hero-btn primary" onClick={scrollToProducts}>
          Grab Deals
        </button>
      </div>
    </section>
  );
};