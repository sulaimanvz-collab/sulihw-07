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

  return (
    <div>
      <h1>Burger Constructor</h1>

      {ingredients.map((item) => {
        return (
          <div key={item.name}>
            <p>{item.name}</p>
            <p>{item.count}</p>

            <button onClick={() => addIngredient(item.name)}>Add</button>
          </div>
        );
      })}
    </div>
  );
};

export default App;
