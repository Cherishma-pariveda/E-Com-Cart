import { useState } from "react";
import api from "../api";
import { useCart } from "../context/CartContext";

const CheckoutForm = () => {
  const { cart, total } = useCart();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheckout = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await api.post("/cart/checkout", { cartItems: cart });
      setReceipt({
        ...res.data.receipt,
        name,
        email,
      });
    } catch (error) {
      console.error("Checkout failed:", error);
      alert("Something went wrong during checkout.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 border rounded-lg mt-6 max-w-md mx-auto bg-white shadow">
      <h3 className="text-xl font-semibold mb-3">Checkout</h3>
      {receipt ? (
        <div className="bg-green-100 p-4 rounded">
          <h4 className="text-lg font-semibold">✅ Payment Successful</h4>
          <p>
            Thank you, <b>{receipt.name}</b>!
          </p>
          <p>Receipt generated at: {new Date(receipt.timestamp).toLocaleString()}</p>
          <p>Total: ₹{receipt.total}</p>
        </div>
      ) : (
        <form onSubmit={handleCheckout}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="block w-full mb-3 p-2 border rounded"
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="block w-full mb-3 p-2 border rounded"
            required
          />
          <button
            type="submit"
            disabled={loading || cart.length === 0}
            className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600 disabled:bg-gray-400"
          >
            {loading ? "Processing..." : `Pay ₹${total}`}
          </button>
        </form>
      )}
    </div>
  );
};

export default CheckoutForm;

