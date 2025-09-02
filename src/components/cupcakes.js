import React from "react";
import { useNavigate } from "react-router-dom";
// ✅ Cakes
import cake1 from "./images/cake1.jpg";
import cake2 from "./images/cake3.jpg";
import cake3 from "./images/cake2.jpg";
import cake4 from "./images/cake4.jpg";
// ✅ Cupcakes
import cake5 from "./images/cupcake1.jpg";
import cake6 from "./images/cupcake2.jpg";
import cake7 from "./images/cupcake3.jpg";
import cake8 from "./images/cupcake4.jpg";
// ✅ Cookies
import cookie1 from "./images/cookie1.jpg";
import cookie2 from "./images/cookie2.jpg";
import cookie3 from "./images/cookie3.jpg";
import cookie4 from "./images/cookie4.jpg";
import cookie5 from "./images/cookie5.jpg";
import cookie6 from "./images/cookie6.jpg";
import cookie7 from "./images/cookie7.jpg";
import cookie8 from "./images/cookie8.jpg";
// ✅ Bread
import bread1 from "./images/bread1.jpg";
import bread2 from "./images/bread2.jpg";
import bread3 from "./images/bread3.jpg";
import bread4 from "./images/bread4.jpg";
import bread5 from "./images/bread5.jpg";
// ✅ Pastries
import pastry1 from "./images/pastry1.jpg";
import pastry2 from "./images/pastry2.jpg";
import pastry4 from "./images/pastry4.jpg";
import pastry5 from "./images/pastry5.jpg";
import pastry6 from "./images/pastry6.jpg";
// ✅ Macarons
import macaron1 from "./images/macron1.jpg";
import macaron2 from "./images/macron2.jpg";
import macaron3 from "./images/macron3.jpg";
import macaron4 from "./images/macron4.jpg";
// ✅ Tarts
import tart1 from "./images/tart1.jpg";
import tart2 from "./images/tart2.jpg";
// Component for each product
function Product({ image, title, price, onAddToCart }) {
  return (
    <div className="cakes">
      <img src={image} alt={title} className="cakeimage" />
      <h3>{title}</h3>
      <p className="price">₹{price}</p>
      <button className="viewCategory" >
        Add to Cart
      </button>
    </div>
  );
}
function Order({ handleAddToCart }) {
  const navigate = useNavigate();
  // ✅ All products list
  const order = [
    // Cakes
    { image: cake1, title: "Chocolate Truffle Cake", price: 650 },
    { image: cake2, title: "Vanilla Cream Cake", price: 550 },
    { image: cake3, title: "Red Velvet Cake", price: 700 },
    { image: cake4, title: "Black Forest Cake", price: 600 },
    // Cupcakes
    { image: cake5, title: "Strawberry Cupcake", price: 90 },
    { image: cake6, title: "Chocolate Cupcake", price: 100 },
    { image: cake7, title: "Blueberry Cupcake", price: 110 },
    { image: cake8, title: "Vanilla Cupcake", price: 85 },
    // Cookies
    { image: cookie1, title: "Chocolate Chip Cookie", price: 60 },
    { image: cookie2, title: "Oatmeal Raisin Cookie", price: 55 },
    { image: cookie3, title: "Peanut Butter Cookie", price: 65 },
    { image: cookie4, title: "Sugar Cookie", price: 50 },
    { image: cookie5, title: "Double Chocolate Cookie", price: 70 },
    { image: cookie6, title: "Almond Cookie", price: 80 },
    { image: cookie7, title: "Coconut Macaroon Cookie", price: 75 },
    { image: cookie8, title: "White Choco Chunk Cookie", price: 90 },
    // Bread
    { image: bread1, title: "Sourdough Bread", price: 120 },
    { image: bread2, title: "Multigrain Bread", price: 100 },
    { image: bread3, title: "Baguette", price: 90 },
    { image: bread4, title: "Ciabatta", price: 110 },
    { image: bread5, title: "Rye Bread", price: 130 },
    // Pastries
    { image: pastry1, title: "Butter Croissant", price: 80 },
    { image: pastry2, title: "Almond Croissant", price: 90 },
    { image: pastry4, title: "Cheese Croissant", price: 95 },
    { image: pastry5, title: "Apple Turnover", price: 85 },
    { image: pastry6, title: "Danish Pastry", price: 100 },
    // Macarons
    { image: macaron1, title: "Raspberry Macaron", price: 70 },
    { image: macaron2, title: "Pistachio Macaron", price: 75 },
    { image: macaron3, title: "Vanilla Macaron", price: 65 },
    { image: macaron4, title: "Chocolate Macaron", price: 80 },
    // Tarts
    { image: tart1, title: "Fruit Tart", price: 150 },
    { image: tart2, title: "Chocolate Dessert", price: 180 },
  ];
  const addToCartAndNavigate = (item) => {
    handleAddToCart(item);
    navigate("/cart");
  };
  return (
    <div className="cakes-list">
      {order.map((item, index) => (
        <Product
          key={index}
          image={item.image}
          title={item.title}
          price={item.price}
          onAddToCart={() => addToCartAndNavigate(item)}
        />
      ))}
    </div>
  );
}
export default Order;
