export default function About() {
  return (
    <main className="p-10">

      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-6">
        About Our Flower Shop
      </h1>

      {/* Description */}
      <p className="text-gray-700 mb-4 max-w-3xl">
        We are a small local flower shop based in San Luis Obispo, California.
        Our goal is to create beautiful handcrafted bouquets that bring joy
        to homes, businesses, and special events.
      </p>

      <p className="text-gray-700 mb-4 max-w-3xl">
        Our customers include individuals buying gifts, restaurants,
        coffee shops, wineries, country clubs, and event planners.
        Each bouquet is designed using fresh seasonal flowers.
      </p>

      <p className="text-gray-700 mb-10 max-w-3xl">
        In addition to bouquets, we are exploring premium care packages
        that combine flowers with luxury items such as chocolates,
        candy, and perfume samples.
      </p>

      {/* Flower Images */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

        <div className="overflow-hidden rounded-xl shadow-md">
          <img
            src="/images/flowers_top_shot.webp"
            alt="Top view of fresh flowers"
            className="w-full h-72 object-cover hover:scale-105 transition duration-300"
          />
        </div>

        <div className="overflow-hidden rounded-xl shadow-md">
          <img
            src="/images/flowers_with_card.webp"
            alt="Bouquet with handwritten card"
            className="w-full h-72 object-cover hover:scale-105 transition duration-300"
          />
        </div>

      </div>

    </main>
  );
}