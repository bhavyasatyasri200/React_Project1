import React from "react";
import molten from "./images/molten.jpg"
import blueberry from "./images/blueberry.jpeg"
import golden from "./images/golden.jpeg"
import lemon from "./images/lemon.jpeg"
import chewy from "./images/chewy1.jpg"
import redvelvet from "./images/redvelvet.jpg";
import roll from "./images/roll.png";
import artisian from "./images/artisian.png";

function ProductCard({ image,title,price}) {
  return (
    <div className="show">
      <img src={image} alt={title} className="image" />
      <div className="innershow">
        <h2 className="text1">{title}</h2>
        <p>${price}</p>
        <button className="viewCategory">Add to Cart</button>
      </div>
    </div>
   
  );
}
function BakeryMenu() {
  const products = [
    { title: "Molten Chocolate Lava Cake", price: 8.99, image: molten },
    { title: "Classic Blueberry Muffin", price: 4.25, image: blueberry },
    { title: "Golden Butter Croissant", price: 3.75, image: golden },
    { title: "Chewy Chocolate Chip Cookies", price: 6.99, image: chewy},
    { title: "Tangy Lemon Meringue Pie", price: 7.0, image: lemon},
    { title: "Classic Cinnamon Roll", price: 3.99, image: roll },
    { title: "Red Velvet Cupcake", price: 5.95, image: redvelvet},
    { title: "Artisan Baguette", price: 3.25, image: artisian},
  ];
   return (
    <div className="main" id="categories">
      <h1>Our Most Popular Delights</h1>
      <div className="main1">
        {products.map((cat, index) => (
          <ProductCard
            key={index}
            image={cat.image}
            title={cat.title}
            price={cat.price}
          />
        ))}
      </div>
    </div>
  );
}
export default BakeryMenu;