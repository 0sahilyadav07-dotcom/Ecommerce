export const Hero = () => {
  const scrollToProducts = () => {
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToCollections = () => {
    document.getElementById("categories")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-content">
            <p className="hero-tag">Modern Luxury Essentials</p>

            <h2>Elevated Style for Everyday Living</h2>

            <p>
              Discover refined fashion, premium accessories, and timeless pieces
              curated for a more elegant shopping experience.
            </p>

            <div className="hero-buttons">
              <button className="hero-btn primary hero-main-btn" onClick={scrollToProducts}>
                Shop Collection
              </button>

              <button className="hero-btn secondary hero-secondary-btn" onClick={scrollToCollections}>
                Explore Categories
              </button>
            </div>

            <div className="hero-note">
              Crafted for a premium, modern lifestyle.
            </div>
          </div>

          <div className="hero-image-wrap premium-hero-image-wrap">
            <img
              src="https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1200&q=80"
              alt="Luxury fashion collection"
              className="hero-image"
            />
            <div className="hero-image-overlay-card">
              <span>Exclusive Edit</span>
              <strong>New Season Arrival</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip-section">
        <div className="container">
          <div className="trust-strip">
            <div className="trust-item">
              <h4>Curated Collections</h4>
              <p>Handpicked pieces with refined taste.</p>
            </div>

            <div className="trust-item">
              <h4>Premium Quality</h4>
              <p>Designed with elegance and detail.</p>
            </div>

            <div className="trust-item">
              <h4>Fast Delivery</h4>
              <p>Luxury shopping with smooth fulfillment.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};