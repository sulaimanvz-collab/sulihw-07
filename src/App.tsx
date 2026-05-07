import { useState } from "react";

const App = () => {
  const ingredientsList = [
    {
      name: "Meat",
      price: 100,
      image: "meat.jpg",
    },

    {
      name: "Cheese",
      price: 50,
      image: "cheese.jpg",
    },

    {
      name: "Salad",
      price: 20,
      image: "salad.jpg",
    },

    {
      name: "Bacon",
      price: 30,
      image: "bacon.jpg",
    },
  ];

  const [ingredients, setIngredients] = useState([
    { name: "Salad", count: 0 },
    { name: "Cheese", count: 0 },
    { name: "Meat", count: 0 },
    { name: "Bacon", count: 0 },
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
    if (item.name === "Salad") {
      return sum + item.count * 20;
    }

    if (item.name === "Cheese") {
      return sum + item.count * 50;
    }

    if (item.name === "Meat") {
      return sum + item.count * 100;
    }

    if (item.name === "Bacon") {
      return sum + item.count * 30;
    }

    return sum;
  }, basePrice);

  return (
    <div>
      <h1>Burger Constructor</h1>

      <h2>Total price: {totalPrice}</h2>

      {ingredients.map((item) => {
        return (
          <div key={item.name}>
            <p>{item.name}</p>

            <p>{item.count}</p>

            <button onClick={() => addIngredient(item.name)}>Add</button>

            <button onClick={() => removeIngredient(item.name)}>Remove</button>
          </div>
        );
      })}
    </div>
  );
};

export default App;
