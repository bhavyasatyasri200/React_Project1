import React from "react";
import face1 from "./images/face1.jpg";
import face2 from "./images/face2.jpg";
import face3 from "./images/face3.jpg";
import face4 from "./images/face4.jpg";

function Faces({ images, title }) {
  return (
    <div className="face">
      <img src={images} alt={title} />
      <p>{title}</p>
    </div>
  );
}

function Card() {
  const card = [
    { images: face1, title: "Baker 1" },
    { images: face2, title: "Baker 2" },
    { images: face3, title: "Baker 3" },
    { images: face4, title: "Baker 4" },
  ];

  return (
    <div className="card">
      <h2>Meet the Faces</h2>
      <div className="faces-container">
        {card.map((cat, index) => (
          <Faces key={index} images={cat.images} title={cat.title} />
        ))}
      </div>
    </div>
  );
}

export default Card;
