"use client";
import { useState } from "react";

export default function BouquetPage({ params }) {

  const [showForm, setShowForm] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const bouquets = [
    {
      slug: "bouquet1",
      name: "Small Bouquet",
      image: "/images/bouquet1.webp",
      description: "Fresh seasonal flowers in a mason jar.",
      price: "$40 + $5 shipping",
    },
    {
      slug: "bouquet2",
      name: "Spring Bouquet",
      image: "/images/bouquet2.webp",
      description: "Bright seasonal blooms.",
      price: "$42",
    },
    {
      slug: "bouquet3",
      name: "Elegant Bouquet",
      image: "/images/bouquet3.webp",
      description: "Elegant floral mix for celebrations.",
      price: "$45",
    },
    {
      slug: "bouquet4",
      name: "Classic Arrangement",
      image: "/images/bouquet4.webp",
      description: "Classic seasonal bouquet.",
      price: "$48",
    },
    {
      slug: "bouquet5",
      name: "Large Bouquet",
      image: "/images/bouquet5.webp",
      description: "Full bouquet with vase and note.",
      price: "$60 with delivery / $55 without",
    },
    {
      slug: "bouquet6",
      name: "Modern Bouquet",
      image: "/images/bouquet6.webp",
      description: "Stylish floral design.",
      price: "$50",
    },
    {
      slug: "bouquet7",
      name: "Garden Bouquet",
      image: "/images/bouquet7.webp",
      description: "Garden-style fresh flowers.",
      price: "$52",
    },
    {
      slug: "bouquet8",
      name: "Luxury Bouquet",
      image: "/images/bouquet8.webp",
      description: "Premium seasonal flowers.",
      price: "$65",
    },
    {
      slug: "bouquet9",
      name: "Premium Arrangement",
      image: "/images/bouquet9.webp",
      description: "Luxury arrangement with specialty flowers.",
      price: "Custom Quote",
    },
  ];

  const bouquet = bouquets.find((b) => b.slug === params.slug);

  if (!bouquet) {
    return <main className="p-10">Bouquet not found</main>;
  }

  const handleSubmit = () => {
    if (!name || !email || !message) {
      alert("Please fill all fields before submitting.");
      return;
    }

    alert("Thank you! Your flower order request has been submitted.");

    setName("");
    setEmail("");
    setMessage("");
    setShowForm(false);
  };

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart.push(bouquet);
    localStorage.setItem("cart", JSON.stringify(cart));

    window.dispatchEvent(new Event("cartUpdated"));

    alert("Bouquet added to cart!");
  };

  return (
    <main className="max-w-4xl mx-auto p-10">

      <div className="overflow-hidden rounded-xl shadow-lg">
        <img
          src={bouquet.image}
          alt={bouquet.name}
          className="w-full h-[400px] object-cover hover:scale-105 transition duration-300"
        />
      </div>

      <h1 className="text-4xl font-bold mt-6 mb-4">
        {bouquet.name}
      </h1>

      <p className="text-gray-600 mb-4">
        {bouquet.description}
      </p>

      <p className="text-xl font-semibold mb-6">
        {bouquet.price}
      </p>

      <div className="flex gap-4">

        <a
          href="/shop"
          className="bg-gray-200 px-6 py-3 rounded-lg hover:bg-gray-300 transition"
        >
          Back to Shop
        </a>

        <button
          onClick={() => setShowForm(true)}
          className="bg-amber-400 px-6 py-3 rounded-lg font-semibold hover:bg-amber-500 hover:scale-105 transition"
        >
          Order Now
        </button>

        <button
          onClick={addToCart}
          className="bg-green-500 text-white px-6 py-3 rounded-lg hover:bg-green-600 transition"
        >
          Add to Cart
        </button>

      </div>

      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

          <div className="bg-white p-8 rounded-xl w-[350px]">

            <h2 className="text-2xl font-bold mb-4">
              Order {bouquet.name}
            </h2>

            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border p-2 mb-3 rounded"
            />

            <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border p-2 mb-3 rounded"
            />

            <textarea
              placeholder="Message / Delivery note"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full border p-2 mb-4 rounded"
            />

            <div className="flex justify-between">

              <button
                onClick={() => setShowForm(false)}
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              >
                Cancel
              </button>

              <button
                onClick={handleSubmit}
                className="px-4 py-2 bg-amber-400 rounded hover:bg-amber-500"
              >
                Submit Order
              </button>

            </div>

          </div>

        </div>
      )}

    </main>
  );
}