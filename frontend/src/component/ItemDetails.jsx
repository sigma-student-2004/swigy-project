import { useParams } from "react-router-dom";
import { foodItems } from "../data/foodItems";

function ItemDetails() {
  const { title, itemName } = useParams();

  const category = foodItems.find(
    (item) => item.title.toLowerCase() === title.toLowerCase()
  );

  const product = category?.items.find(
    (item) => item.name.toLowerCase() === itemName.toLowerCase()
  );

  if (!product) return <h2>Item Not Found</h2>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p>Price: ₹{product.price}</p>
    </div>
  );
}

export default ItemDetails;