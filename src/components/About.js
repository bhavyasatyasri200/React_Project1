// About.js
import React from "react";
import image from "./images/aboutimg.jpeg";
import vorlant from "./images/vorlant.png";
import chef from "./images/chef.jpeg";
import Matching from "./fresh";
import Card from "./meetfaces";
import Footer from "./footer"

function About() {
  return (
    <div className="head">
      {/* Section 1 */}
      <div className="about1">
        <div className="about">
          <h1>Sweet Delights: Our Delicious Story</h1>
          <p className="para">
            From a humble kitchen to a beloved community bakery, we've poured our
            heart and soul into every batch. Discover the journey that makes
            Sweet Delights Bakery a place where every bite tells a story.
          </p>
        </div>
        <div className="imagess">
          <img src={image} alt="about bakery" />
        </div>
      </div>

      {/* Section 2 */}
      <div className="matter">
        <div className="one">
          <h2>Crafted with Passion, Baked with Love</h2>
          <p>
            Our story began over two decades ago with a simple desire to share
            the joy of homemade baked goods. Starting from cherished family
            recipes, we've grown, but our commitment to artisanal quality
            remains unwavering.
            <br />
            We believe that true delight comes from ingredients carefully
            selected, techniques perfected over generations, and a dash of
            genuine love in every recipe.
            <br />
            Every morning, our bakers arrive before dawn to ensure that the aroma
            of fresh bread and pastries fills the air, welcoming you to a taste
            of tradition and innovation.
          </p>
        </div>
        <div className="two">
          <img src={vorlant} alt="bakery process" />
        </div>
      </div>

      {/* Section 3 */}
      <div className="matter">
        <div className="two">
          <img src={chef} alt="chef" />
        </div>
        <div className="one">
          <h2>Our Promise: Quality</h2>
          <p>
            At Sweet Delights, our mission is to create moments of happiness,
            one delicious treat at a time. We are dedicated to using the finest
            ingredients, supporting local producers, and fostering a warm,
            welcoming environment for our customers and team. Our values guide
            every decision — from the flour we choose to the smile we share.
          </p>
        </div>
      </div>

      {/* Features & Team */}
      <Matching />
      <Card />
      <Footer />
    </div>
  );
}

export default About;
