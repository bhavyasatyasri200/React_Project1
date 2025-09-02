import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";
import Category from "./components/Category";
import Cart from "./components/Cart";
import Navbar from "./Navbar";


function App() {
 

  

  return (
    <div className="App">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route
          path="/category"
          element={<Category/>}
        />
        <Route
          path="/cart"
          element={
            <Cart
              
            />
          }
        />
      
      </Routes>
    </div>
  );
}

export default App;
