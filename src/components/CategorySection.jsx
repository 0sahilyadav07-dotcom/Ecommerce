import { BannerCarousel } from "../components/BannerCarousel";

export const CategorySection = ({
  categories,
  selectedCategory,
  setSelectedCategory,
}) => {
  return (
    <section className="section" id="categories">
      <div className="container">
        <div className="section-heading">
          <h3>Shop by Category</h3>
          <p>Browse the most popular categories</p>
        </div>

        <div className="category-grid">
          {categories.map((category) => (
            <button
              key={category}
              className={`category-card ${
                selectedCategory === category ? "active-category" : ""
              }`}
              onClick={() => {
                setSelectedCategory(category);
                document
                  .getElementById("products")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            >
              {category}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};