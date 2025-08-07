import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import menuData from "../components/menuData";

const Menu = () => {
  const navigate = useNavigate();

  const [category, setCategory] = useState("Biriyani");
  const [cart, setCart] = useState(() => {
    const stored = localStorage.getItem("orderHistory");
    return stored ? JSON.parse(stored) : [];
  });
  const [quantities, setQuantities] = useState({});

  useEffect(() => {
    localStorage.setItem("orderHistory", JSON.stringify(cart));
  }, [cart]);

  const handleQuantityChange = (itemName, change) => {
    setQuantities((prev) => {
      const newQty = Math.min(20, Math.max(1, (prev[itemName] || 1) + change));
      return { ...prev, [itemName]: newQty };
    });
  };

  const handleAddToCart = (item) => {
    const qty = quantities[item.name] || 1;
    const existingIndex = cart.findIndex(
      (cartItem) => cartItem.name === item.name
    );

    let updatedCart = [...cart];
    if (existingIndex >= 0) {
      updatedCart[existingIndex].qty += qty;
    } else {
      updatedCart.push({ ...item, qty });
    }

    setCart(updatedCart);
  };

  const removeFromCart = (index) => {
    const updated = [...cart];
    updated.splice(index, 1);
    setCart(updated);
  };

  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.qty, 0);

  const placeOrder = () => {
    if (cart.length > 0) {
      navigate("/payment");
    } else {
      alert("Cart is empty!");
    }
  };

  return (
    <div className="p-5">
      <h1 className="text-4xl font-bold text-center mb-6">
        🍽️ Plate Portal Menu
      </h1>

      <div className="flex flex-wrap justify-center gap-3 mb-5">
        {Object.keys(menuData).map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded ${
              category === cat
                ? "bg-orange-500 text-white"
                : "bg-gray-200 text-black"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {menuData[category].map((item, index) => (
          <div key={index} className="bg-white rounded shadow p-3 text-black">
            <div className="w-full max-w-[450px] aspect-[9/7] rounded overflow-hidden mx-auto mb-2 bg-gray-100">
              <img
                src={item.img}
                alt={item.name}
                loading={index === 0 ? "eager" : "lazy"}
                decoding="async"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-bold text-lg">{item.name}</h2>
            <p className="text-orange-600">Tk {item.price}</p>

            <div className="flex items-center gap-2 mt-2">
              <button
                onClick={() => handleQuantityChange(item.name, -1)}
                className="px-2 py-1 bg-red-500 text-white rounded"
              >
                -
              </button>
              <span>{quantities[item.name] || 1}</span>
              <button
                onClick={() => handleQuantityChange(item.name, 1)}
                className="px-2 py-1 bg-green-500 text-white rounded"
              >
                +
              </button>
            </div>

            <button
              onClick={() => handleAddToCart(item)}
              className="bg-blue-600 text-white px-3 py-1 rounded mt-2"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      <div className="mt-10 bg-gray-800 p-4 rounded">
        <h3 className="text-2xl font-bold mb-3 text-white">🛒 Your Cart</h3>
        {cart.length === 0 ? (
          <p className="text-gray-400">Cart is empty.</p>
        ) : (
          <>
            <ul>
              {cart.map((item, idx) => (
                <li
                  key={idx}
                  className="flex justify-between items-center bg-gray-700 text-white p-2 mb-2 rounded"
                >
                  <span>
                    {item.name} (x{item.qty})
                  </span>
                  <button
                    onClick={() => removeFromCart(idx)}
                    className="text-sm bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>

            <p className="text-white font-semibold text-lg mt-2">
              Total: Tk {totalPrice}
            </p>

            <button
              onClick={placeOrder}
              disabled={cart.length === 0}
              className={`mt-3 px-4 py-2 rounded ${
                cart.length === 0
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-yellow-500 text-black hover:bg-yellow-600"
              }`}
            >
              ✅ Place Order
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default Menu;
