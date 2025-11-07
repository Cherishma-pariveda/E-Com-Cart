import { useCart } from "../context/CartContext";
import CheckoutForm from "../components/CheckoutForm";
const CartPage = () => {
  const { cart, removeFromCart, total } = useCart();

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div>
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex justify-between border-b py-2 items-center"
            >
              <span>
                {item.name} x {item.qty}
              </span>
              <span>₹{item.price * item.qty}</span>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}

          <h3 className="text-xl font-semibold mt-4">Total: ₹{total}</h3>
          <CheckoutForm/>
        </div>
      )}
    </div>
  );
};

export default CartPage;
