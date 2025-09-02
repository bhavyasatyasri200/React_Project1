import React from "react";
import Categories from "./delicioushome";
import BakeryMenu from "./Mostpopularhome";
import Footer from "./footer";
function Home() {
  return (
    <div className="Home1">
      <div className="Home">
        <br /><br /><br /><br /><br /><br /><br /><br />
      <h1>Sweet Delights Bakery</h1>
          <p>
            Crafted with passion, baked with love. Experience the taste of pure
            <br />
            happiness in every bite.
          </p>
        <br /><br /><br /><br />
       <button
        className="explore"
        onClick={() =>
          document.getElementById("categories").scrollIntoView({ behavior: "smooth" })
        }
      >
        Explore Our Delights
      </button>
        <br /><br /><br /><br />
      </div>
      <br /> <br /> <br /><br /><br /><br /><br />
      <Categories />
      <br />
      <BakeryMenu />
      <br /><br />
      <div className="indulge">
        <h2>Ready to Indulge?</h2>
        <p>Discover your next favorite treat or order a custom cake for your special occasion.We're here to make life a little sweeter.</p>
      </div>
      <Footer />
    </div>
    
  );
}
export default Home;
