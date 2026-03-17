"use client";
import { useEffect, useState } from "react";

export default function CartPage() {

  const [cart, setCart] = useState([]);

  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(storedCart);
  }, []);

  const removeItem = (index) => {

    const updatedCart = [...cart];
    updatedCart.splice(index, 1);

    setCart(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));

    window.dispatchEvent(new Event("cartUpdated"));
  };

  const clearCart = () => {

    localStorage.removeItem("cart");
    setCart([]);

    window.dispatchEvent(new Event("cartUpdated"));
  };

  return (
    <main className="max-w-5xl mx-auto p-10">

      <h1 className="text-3xl font-bold mb-8">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">
          Your cart is empty.
        </p>
      ) : (
        <>
          <div className="grid md:grid-cols-2 gap-6">

            {cart.map((item, index) => (
              <div
                key={index}
                className="bg-white p-5 rounded-xl shadow hover:shadow-lg transition"
              >

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-48 object-cover rounded mb-4"
                />

                <h2 className="text-xl font-semibold">
                  {item.name}
                </h2>

                <p className="text-gray-600">
                  {item.description}
                </p>

                <p className="mt-2 font-semibold">
                  {item.price}
                </p>

                <button
                  onClick={() => removeItem(index)}
                  className="mt-4 bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition"
                >
                  Remove Item
                </button>

              </div>
            ))}

          </div>

          <div className="mt-10 text-center">

            <button
              onClick={clearCart}
              className="bg-gray-800 text-white px-6 py-3 rounded-lg hover:bg-black transition"
            >
              Clear Cart
            </button>

          </div>
        </>
      )}

    </main>
  );
}