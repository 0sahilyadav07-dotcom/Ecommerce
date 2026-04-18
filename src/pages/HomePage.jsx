import { Hero } from "../components/Heros";
import { CategorySection } from "../components/CategorySection";
import { ProductGrid } from "../components/ProductGrid";
import { PromoBanner } from "../components/PromoBanner";
import { Newsletter } from "../components/Newsletter";
import { Footer } from "../components/Footer";
import { BannerCarousel } from "../components/BannerCarousel";

export const HomePage = ({
  categories,
  selectedCategory,
  setSelectedCategory,
  products,
  loading,
  onOpenProduct,
  onAddToCart,
  onToggleFavorite,
  isFavorite,
  onSubscribe,
}) => {
  return (
    <>
      <Hero />
      <BannerCarousel />

      <CategorySection
        categories={categories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <ProductGrid
        products={products}
        loading={loading}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
        onOpenProduct={onOpenProduct}
        onAddToCart={onAddToCart}
        onToggleFavorite={onToggleFavorite}
        isFavorite={isFavorite}
      />

      <PromoBanner />
      <Newsletter onSubscribe={onSubscribe} />
      <Footer />
    </>
  );
};