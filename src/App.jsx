import { useEffect, useMemo, useState } from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";
import { Navbar } from "./components/Navbar";
import { CartSidebar } from "./components/CartSidebar";
import { Toast } from "./components/Toast";
import { BackToTop } from "./components/BackToTop";
import { WishlistSidebar } from "./components/WishlistSidebar";
import { HomePage } from "./pages/HomePage";
import { ProductDetailsPage } from "./pages/ProductDetailsPage";
import { CartPage } from "./pages/CartPage";
import { WishlistPage } from "./pages/WishlistPage";
import { AuthPage } from "./pages/AuthPage";
import { OrdersPage } from "./pages/OrdersPage";
import { CheckoutPage } from "./pages/CheckoutPage";

function App() {
  const [theme, setTheme] = useState("light");
  const [products, setProducts] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [favoriteItems, setFavoriteItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [toast, setToast] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const storedTheme = localStorage.getItem("shop-theme");
    const storedCart = localStorage.getItem("shop-cart");
    const storedWishlist = localStorage.getItem("shop-wishlist");

    if (storedTheme) setTheme(storedTheme);
    if (storedCart) setCartItems(JSON.parse(storedCart));
    if (storedWishlist) setFavoriteItems(JSON.parse(storedWishlist));
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", theme);
    localStorage.setItem("shop-theme", theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("shop-cart", JSON.stringify(cartItems));
  }, [cartItems]);

  useEffect(() => {
    localStorage.setItem("shop-wishlist", JSON.stringify(favoriteItems));
  }, [favoriteItems]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products");
        const data = await res.json();

        const brandNames = [
          "Aurelium",
          "Veloura",
          "Maison Élan",
          "Solvane",
          "Noir Atelier",
          "Luxe Theory",
        ];

        const improvedProducts = data.map((product, index) => {
          const oldPrice = Number((product.price * 1.25).toFixed(2));
          const discount = Math.round(
            ((oldPrice - product.price) / oldPrice) * 100
          );

          return {
            ...product,
            brand: brandNames[index % brandNames.length],
            badge:
              index % 4 === 0
                ? "Best Seller"
                : index % 4 === 1
                ? "New"
                : index % 4 === 2
                ? "Sale"
                : "Trending",
            stock: index % 5 === 0 ? "Low Stock" : "In Stock",
            delivery: index % 3 === 0 ? "Free Delivery" : "Fast Delivery",
            oldPrice,
            discount,
            section:
              index % 3 === 0
                ? "featured"
                : index % 3 === 1
                ? "trending"
                : "new-arrivals",
          };
        });

        setProducts(improvedProducts);
      } catch (error) {
        console.error("Failed to fetch products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = useMemo(() => {
    const mapped = products.map((p) => p.category);
    return ["all", ...new Set(mapped)];
  }, [products]);

  const showToast = (message) => {
    setToast(message);
    setTimeout(() => setToast(""), 2200);
  };

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      showToast(`Switched to ${next} mode`);
      return next;
    });
  };

  const addToCart = (product) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [...prev, { ...product, quantity: 1 }];
    });

    showToast("Added to cart");
  };

  const removeFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    showToast("Removed from cart");
  };

  const updateQuantity = (id, type) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id !== id) return item;
          const newQty = type === "inc" ? item.quantity + 1 : item.quantity - 1;
          return { ...item, quantity: newQty };
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const toggleFavorite = (product) => {
    setFavoriteItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);

      if (exists) {
        showToast("Removed from wishlist");
        return prev.filter((item) => item.id !== product.id);
      }

      showToast("Added to wishlist");
      return [...prev, product];
    });
  };

  const removeFromWishlist = (id) => {
    setFavoriteItems((prev) => prev.filter((item) => item.id !== id));
    showToast("Removed from wishlist");
  };

  const isFavorite = (id) => favoriteItems.some((item) => item.id === id);

  const handleSubscribe = () => {
    showToast("Subscribed successfully");
  };

  return (
    <div className="app">
      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)}
        favoritesCount={favoriteItems.length}
        openCart={() => setIsCartOpen(true)}
        openWishlist={() => setIsWishlistOpen(true)}
      />

      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              categories={categories}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              products={products}
              loading={loading}
              onAddToCart={addToCart}
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
              onSubscribe={handleSubscribe}
            />
          }
        />
        <Route
          path="/product/:id"
          element={
            <ProductDetailsPage
              products={products}
              onAddToCart={addToCart}
              onToggleFavorite={toggleFavorite}
              isFavorite={isFavorite}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <CartPage
              cartItems={cartItems}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          }
        />
        <Route
          path="/wishlist"
          element={
            <WishlistPage
              favoriteItems={favoriteItems}
              removeFromWishlist={removeFromWishlist}
              onAddToCart={addToCart}
            />
          }
        />
        <Route path="/auth" element={<AuthPage />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/checkout" element={<CheckoutPage cartItems={cartItems} />} />
      </Routes>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        removeFromCart={removeFromCart}
        updateQuantity={updateQuantity}
      />

      <WishlistSidebar
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        favoriteItems={favoriteItems}
        removeFromWishlist={removeFromWishlist}
        onAddToCart={addToCart}
      />

      <BackToTop />
      {toast && <Toast message={toast} />}
    </div>
  );
}

export default App;