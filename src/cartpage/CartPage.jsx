import React from "react";
import { FaTrash } from "react-icons/fa";

const CartPage = ({ cart, total, removeFromCart, removeAllFromCart, increaseQuantity, decreaseQuantity }) => {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700"> Your Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center py-20 text-gray-600">
          <img
            src="https://cdn-icons-png.flaticon.com/512/2038/2038854.png"
            alt="Empty cart"
            className="mx-auto w-40 mb-4 opacity-80"
          />
          <p className="text-lg font-medium">Your cart is empty</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/*  Product List */}
          <div className="md:col-span-2 space-y-4">
            {cart.map((item, index) => (
              <div
                key={index}
                className="flex items-center justify-between bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 object-cover rounded-lg border"
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold">{item.name}</h3>
                    <p className="text-gray-500">${item.price.toFixed(2)} each</p>
                    
                    <div className="flex items-center gap-2 mt-2">
                      {item.quantity === 1 ? (
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-red-600 text-xs"
                          title="Remove from cart"
                        >
                          <FaTrash />
                        </button>
                      ) : (
                        <button
                          onClick={() => decreaseQuantity(item.id)}
                          className="bg-gray-200 text-gray-700 w-6 h-6 rounded-full flex items-center justify-center hover:bg-gray-300 text-sm"
                        >
                          -
                        </button>
                      )}
                      <span className="text-sm font-semibold px-2">{item.quantity}</span>
                      <button
                        onClick={() => increaseQuantity(item.id)}
                        className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center hover:bg-blue-700 text-sm"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-gray-800">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                  <p className="text-sm text-gray-500">
                    {item.quantity} × ${item.price.toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="bg-white p-6 rounded-xl shadow-md h-fit sticky top-10">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>
            
        
             <div className="mb-4 max-h-60 overflow-y-auto scrollbar-hide">
              {cart.map((item, index) => (
                <div key={index} className="flex justify-between items-center py-2 border-b border-gray-100">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-gray-800">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      {item.quantity} × ${item.price.toFixed(2)} = ${(item.price * item.quantity).toFixed(2)}
                    </p>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 text-xs hover:underline"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="flex justify-between mb-2">
              <span>Items:</span>
              <span>{cart.length}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-semibold border-t pt-2 mt-2 text-lg">
              <span>Total:</span>
              <span className="text-blue-600">${total.toFixed(2)}</span>
            </div>

            {/* Remove Button */}
            <button 
              onClick={removeAllFromCart}
              className="bg-red-500 text-white w-full mt-4 py-2 rounded-lg hover:bg-red-600"
            >
              Remove All Items
            </button>

            <button className="bg-green-600 text-white w-full mt-3 py-2 rounded-lg hover:bg-green-700">
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
