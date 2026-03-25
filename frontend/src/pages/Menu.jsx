import { useNavigate, useParams } from "react-router-dom";
import foodItemsDetails from "../data/foodItemsDetails";

function Menu() {
    const { title } = useParams();
    const navigate=useNavigate();

    const selectedCategory = foodItemsDetails.find(
        (items) => items.title.toLowerCase() === title.toLowerCase()
    );

    if (!selectedCategory) {
        return (    
            <h1>Category not found</h1>)
    }

    return (
        <div className="mt-8 ">
            <h2 className="text-2xl font-bold mb-4 mx-6">
                {selectedCategory.title} Menu :
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mx-6">
                {selectedCategory.items.map((product) => (
                    <div key={product.id} className="p-4 border rounded-lg shadow" onClick={()=>navigate(`/dashboard/${selectedCategory.title}/${product.name}`)}>

                        <img
                            src={product.img}
                            alt={product.name}
                            className="w-full h-32 object-cover rounded-md mx-auto"
                        />

                        <h4 className="font-semibold mt-2">{product.name}</h4>
                        <p className="text-green-600">₹{product.price}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}

export default Menu;