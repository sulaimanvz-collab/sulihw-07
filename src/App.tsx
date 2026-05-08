import { useState } from "react";

import "./App.css";

import meatImage from "./assets/meat.png";
import cheeseImage from "./assets/cheese.png";
import saladImage from "./assets/salad.png";
import tomatoImage from "./assets/tomato.png";

import IngredientCard from "./components/IngridientCard/IngredientCard";
import BurgerView from "./components/BurgerView/BurgerView";

const App = () => {
  const ingredientsList = [
    {
      name: "Meat",
      price: 100,
      image: meatImage,
    },

    {
      name: "Cheese",
      price: 50,
      image: cheeseImage,
    },

    {
      name: "Salad",
      price: 20,
      image: saladImage,
    },

    {
      name: "Tomato",
      price: 30,
      image: tomatoImage,
    },
  ];

  const [ingredients, setIngredients] = useState([
    { name: "Salad", count: 0 },
    { name: "Cheese", count: 0 },
    { name: "Meat", count: 0 },
    { name: "Tomato", count: 0 },
  ]);

  const addIngredient = (name: string) => {
    setIngredients((prev) => {
      return prev.map((item) => {
        if (item.name === name) {
          return {
            ...item,
            count: item.count + 1,
          };
        }

        return item;
      });
    });
  };

  const removeIngredient = (name: string) => {
    setIngredients((prev) => {
      return prev.map((item) => {
        if (item.name === name && item.count > 0) {
          return {
            ...item,
            count: item.count - 1,
          };
        }

        return item;
      });
    });
  };

  const basePrice = 30;

  const totalPrice = ingredients.reduce((sum: number, item) => {
    const ingredientInfo = ingredientsList.find(
      (ingredient) => ingredient.name === item.name,
    );

    if (!ingredientInfo) {
      return sum;
    }

    return sum + item.count * ingredientInfo.price;
  }, basePrice);

  return (
    <div className="container">
      <div className="left">
        <h1>Burger Constructor</h1>

        <h2>Total price: {totalPrice} som</h2>

        {ingredientsList.map((item) => {
          const currentIngredient = ingredients.find(
            (ingredient) => ingredient.name === item.name,
          );

          return (
            <IngredientCard
              key={item.name}
              name={item.name}
              image={item.image}
              price={item.price}
              count={currentIngredient?.count || 0}
              onAdd={() => addIngredient(item.name)}
              onRemove={() => removeIngredient(item.name)}
            />
          );
        })}
      </div>

      <div className="right">
        <BurgerView ingredients={ingredients} />
      </div>
    </div>
  );
};

export default App;
