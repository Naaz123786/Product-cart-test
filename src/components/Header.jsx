import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = ({ cartCount }) => {
  const location = useLocation();
  
  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center shadow">
      <Link to="/" className="text-2xl font-bold hover:text-blue-200">
        🛍️ Product Store
      </Link>
      <Link
        to="/cart"
        className={`px-4 py-2 rounded font-semibold hover:bg-blue-700 ${
          location.pathname === "/cart" ? "bg-blue-700" : "bg-blue-500"
        }`}
      >
        Cart ({cartCount})
      </Link>
    </header>
  );
};

export default Header;
