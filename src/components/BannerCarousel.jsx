import { useEffect, useState } from "react";

const banners = [
  {
    title: "Summer Sale is Live",
    text: "Up to 50% off on selected items.",
  },
  {
    title: "New Arrivals Weekly",
    text: "Fresh styles and latest gadgets every week.",
  },
  {
    title: "Free Delivery Deals",
    text: "Get fast delivery on popular products.",
  },
];

export const BannerCarousel = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % banners.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section">
      <div className="container">
        <div className="carousel-card">
          <h3>{banners[current].title}</h3>
          <p>{banners[current].text}</p>
        </div>
      </div>
    </section>
  );
};