import "./BurgerView.css";

interface Ingredient {
  name: string;
  count: number;
}

interface Props {
  ingredients: Ingredient[];
}

const BurgerView = ({ ingredients }: Props) => {
  const burgerIngredients = ingredients.flatMap((item) => {
    return Array(item.count)
      .fill(0)
      .map((_, index) => {
        return <div key={item.name + index} className={item.name} />;
      });
  });

  return (
    <div className="Burger">
      <div className="BreadTop">
        <div className="Seeds1"></div>
        <div className="Seeds2"></div>
      </div>

      {burgerIngredients.length > 0 ? (
        burgerIngredients
      ) : (
        <p>Please start adding ingredients!</p>
      )}

      <div className="BreadBottom"></div>
    </div>
  );
};

export default BurgerView;