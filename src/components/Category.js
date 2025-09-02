// Contact.js
import React from "react";
import Order  from "./cupcakes";
import Footer  from "./footer";

function Category() {
  return (
    <div className="Category">
      <div className="mainitem">
          <h1 className="para2">Our Delicious Foods</h1>
          <p className="para1">Discover a world of flavors crafted with love and fresh ingredients. 
                Our delicious foods bring joy to every bite.
                Enjoy food that not only satisfies your hunger but also creates moments of joy.</p>
       </div>
       <Order />
       <Footer />
    </div>
  );
}

export default Category;
