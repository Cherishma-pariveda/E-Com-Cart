import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const Navbar = () => {
  const { cart } = useCart();

  return (
    <nav className="flex justify-between items-center bg-gray-800 text-white px-6 py-3">
      <Link to="/" className="font-bold text-lg">
        🛍️ Mock E-Com
      </Link>
      <Link to="/cart" className="relative">
        🛒 Cart ({cart.length})
      </Link>
    </nav>
  );
};

export default Navbar;
