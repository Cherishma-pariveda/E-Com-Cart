import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
   const { addToCart } = useCart();
  return (
    <div className="border p-4 rounded-lg shadow">
      <h3 className="font-semibold">{product.name}</h3>
      <p>₹{product.price}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-2 bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default ProductCard;
