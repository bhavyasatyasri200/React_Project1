import React from "react";
import cakes from './images/cakes.jpeg';
import cookies from './images/cookies.jpeg';
import macrons from './images/macrons.jpg';
import muffins from './images/muffins.jpeg';
import bread from './images/breads.jpeg';
import pastry from './images/pastries.jpg';
import {Link } from "react-router-dom";

function CategoryCard({ image, title, description }) {
  return (
    <div className="show">
      <img src={image} alt={title} className="image" />
      <div className="innershow">
        <h2 className="text1">{title}</h2>
        <p className="para">{description}</p>
         <Link to="/category">
        <button className="viewCategory">

          View Category
        </button>
        </Link>
        
      </div>
    </div>
  );
}

// Categories Section
function Categories() {
  const categories = [
    {
      title: "Cakes & Cupcakes",
      description:
        "Celebrate every moment with our freshly baked, custom-designed cakes and delightful cupcakes.",
      image: cakes,
    },
    {
      title: "Cookies & Bars",
      description:
        "Indulge in our variety of classic cookies and chewy bars, perfect for any craving cookies and Bars.",
      image: cookies,
    },
    {
      title: "Artisan Breads",
      description:
        "From rustic sourdoughs to sweet brioche, discover our daily baked artisan bread selection.",
      image: bread,
    },
    {
      title: "Croissants & Pastries",
      description:
        "Flaky, buttery croissants and delicate pastries baked fresh every day.",
      image: pastry,
    },
    {
      title: "Macarons",
      description:
        "Colorful, delicate, and perfectly sweet macarons for every occasion.",
      image: macrons,
    },
    {
      title: "Tarts & Desserts",
      description:
        "Elegant tarts and desserts topped with fresh fruits and flavors you’ll love.",
      image: muffins,
    },
  ];

  return (
    <div className="main" id="categories">
      <h1>Our Delicious Categories</h1>
      <div className="main1">
        {categories.map((cat, index) => (
          <CategoryCard
            key={index}
            image={cat.image}
            title={cat.title}
            description={cat.description}
          />
        ))}
      </div>
    </div>
  );
}

export default Categories;
