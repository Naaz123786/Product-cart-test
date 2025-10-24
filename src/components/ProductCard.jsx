import React from "react";
import { FaTrash } from "react-icons/fa";

const ProductCard = ({ product, addToCart, cart, increaseQuantity, decreaseQuantity, removeFromCart }) => {
  const cartItem = cart.find(item => item.id === product.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  return (
    <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition text-center">
      <img
        src={product.image}
        alt={product.name}
        className="mx-auto mb-3 w-40 h-40 object-cover rounded"
      />
      <h3 className="font-semibold text-lg">{product.name}</h3>
      <p className="text-gray-500 mb-2">${product.price.toFixed(2)}</p>
      
      {quantity === 0 ? (
        <button
          onClick={() => addToCart(product)}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Add to Cart
        </button>
      ) : (
        <div className="flex items-center justify-center gap-2">
          {quantity === 1 ? (
            <button
              onClick={() => removeFromCart(product.id)}
              className="bg-red-500 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-600"
              title="Remove from cart"
            >
              <FaTrash />
            </button>
          ) : (
            <button
              onClick={() => decreaseQuantity(product.id)}
              className="bg-gray-200 text-gray-700 w-8 h-8 rounded-full flex items-center justify-center hover:bg-gray-300"
            >
              -
            </button>
          )}
          <span className="text-lg font-semibold px-3">{quantity}</span>
          <button
            onClick={() => increaseQuantity(product.id)}
            className="bg-blue-600 text-white w-8 h-8 rounded-full flex items-center justify-center hover:bg-blue-700"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
};

export default ProductCard;
