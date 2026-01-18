import React from "react";
import foodData from "../data/foodData";
import FoodItem from "../components/FoodItem";

function Menu({ cart, setCart }) {
  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  return (
    <div className="container">
      <h2>Food Menu</h2>
      <div className="food-list">
        {foodData.map((food) => (
          <FoodItem key={food.id} food={food} addToCart={addToCart} />
        ))}
      </div>
    </div>
  );
}

export default Menu;
