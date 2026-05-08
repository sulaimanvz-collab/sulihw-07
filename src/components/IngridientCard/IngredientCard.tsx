interface Props {
  name: string;
  image: string;
  price: number;
  count: number;
  onAdd: () => void;
  onRemove: () => void;
}

const IngredientCard = ({
  name,
  image,
  price,
  count,
  onAdd,
  onRemove,
}: Props) => {
  return (
    <div className="ingredient-card">
      <img src={image} alt={name} width={50} />

      <p>{name}</p>

      <p>Price: {price}</p>

      <p>Count: {count}</p>

      <button onClick={onAdd}>Add</button>

      <button onClick={onRemove} style={{ marginLeft: "10px" }}>
        Remove
      </button>
    </div>
  );
};

export default IngredientCard;
