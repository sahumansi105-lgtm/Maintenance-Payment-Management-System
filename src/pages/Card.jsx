import React, { useEffect, useState } from "react";
import axios from "axios";
import "../pages/card.css";
import lift from "../assets/lift.jpg";

function Home() {
  const [cards, setCards] = useState([]);

  // Fetch API Data
  const fetchCards = async () => {
    try {
      const res = await axios.get(
        "https://69174b72a7a34288a280444d.mockapi.io/api/hotel"
      );
      setCards(res.data); // store API data in state
    } catch (err) {
      console.error("API Error:", err);
    }
  };

  useEffect(() => {
    fetchCards();
  }, []);

  return (
    <div className="card-container">
      {cards.map((item) => (
        <div className="card" key={item.id}>
          {/* <img src={lift} alt={item.title} className="card-img" /> */}

          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <p>₹ {item.price}</p>
          <p>⭐ {item.rating}</p>
        </div>
      ))}
    </div>
  );
}

export default Home;