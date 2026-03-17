export default function Shop() {
  return (
    <main className="p-10">

      {/* Page Heading */}
      <h1 className="text-4xl font-bold mb-4">
        Our Flower Bouquets
      </h1>

      <p className="mb-10 text-gray-700">
        Browse our handcrafted floral arrangements made in San Luis Obispo.
        Every bouquet is prepared with fresh seasonal flowers and includes a handwritten note.
      </p>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

        <a href="/shop/bouquet1">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet1.webp" alt="Bouquet 1" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Small Bouquet</h2>
            <p className="text-gray-600 mt-2">Fresh seasonal flowers in a mason jar.</p>
            <p className="mt-3 font-medium">$40 + $5 shipping</p>
          </div>
        </a>

        <a href="/shop/bouquet2">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet2.webp" alt="Bouquet 2" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Spring Bouquet</h2>
            <p className="text-gray-600 mt-2">Bright seasonal blooms.</p>
            <p className="mt-3 font-medium">$42</p>
          </div>
        </a>

        <a href="/shop/bouquet3">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet3.webp" alt="Bouquet 3" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Elegant Bouquet</h2>
            <p className="text-gray-600 mt-2">Elegant floral mix for celebrations.</p>
            <p className="mt-3 font-medium">$45</p>
          </div>
        </a>

        <a href="/shop/bouquet4">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet4.webp" alt="Bouquet 4" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Classic Arrangement</h2>
            <p className="text-gray-600 mt-2">Classic seasonal bouquet.</p>
            <p className="mt-3 font-medium">$48</p>
          </div>
        </a>

        <a href="/shop/bouquet5">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet5.webp" alt="Bouquet 5" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Large Bouquet</h2>
            <p className="text-gray-600 mt-2">Full bouquet with vase and note.</p>
            <p className="mt-3 font-medium">$60 with delivery</p>
            <p className="font-medium">$55 without delivery</p>
          </div>
        </a>

        <a href="/shop/bouquet6">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet6.webp" alt="Bouquet 6" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Modern Bouquet</h2>
            <p className="text-gray-600 mt-2">Stylish floral design.</p>
            <p className="mt-3 font-medium">$50</p>
          </div>
        </a>

        <a href="/shop/bouquet7">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet7.webp" alt="Bouquet 7" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Garden Bouquet</h2>
            <p className="text-gray-600 mt-2">Garden-style fresh flowers.</p>
            <p className="mt-3 font-medium">$52</p>
          </div>
        </a>

        <a href="/shop/bouquet8">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet8.webp" alt="Bouquet 8" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Luxury Bouquet</h2>
            <p className="text-gray-600 mt-2">Premium seasonal flowers.</p>
            <p className="mt-3 font-medium">$65</p>
          </div>
        </a>

        <a href="/shop/bouquet9">
          <div className="bg-white p-4 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition">
            <img src="/images/bouquet9.webp" alt="Bouquet 9" className="w-full h-64 object-cover rounded"/>
            <h2 className="text-xl font-semibold mt-3">Premium Arrangement</h2>
            <p className="text-gray-600 mt-2">Luxury arrangement with specialty flowers.</p>
            <p className="mt-3 font-medium">Custom Quote</p>
          </div>
        </a>

      </div>

      {/* Delivery Section */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold mb-4">
          Delivery Information
        </h2>

        <p className="mb-2">
          Orders require at least <strong>1 day advance notice</strong>.
        </p>

        <p>
          Same-day delivery available for an additional
          <strong> $20 surcharge</strong>.
        </p>
      </section>

    </main>
  );
}