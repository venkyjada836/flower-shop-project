export default function Home() {
  return (
    <main className="bg-[#fffaf3]">

      {/* Hero Section */}
      <section className="relative h-[420px] w-full overflow-hidden">

        <img
          src="/images/bouquet1.webp"
          alt="Fresh flowers bouquet"
          className="w-full h-full object-cover scale-105"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px] flex items-center">

          <div className="max-w-6xl mx-auto px-8 text-white group">

            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight transition duration-300 group-hover:-translate-y-1">
              Fresh Flowers in <br />
              San Luis Obispo
            </h1>

            <p className="max-w-xl text-lg mb-6 text-gray-200 transition duration-300 group-hover:scale-105">
              Handcrafted floral bouquets for gifts, restaurants,
              wineries, private events, and home décor.
            </p>

            <a
              href="/shop"
              className="inline-block bg-amber-400 hover:bg-amber-500 hover:scale-105 text-black font-semibold px-6 py-3 rounded-lg transition duration-300 shadow-lg"
            >
              Browse Our Bouquets
            </a>

          </div>

        </div>

      </section>


      {/* Featured Bouquets */}
      <section className="max-w-6xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold mb-10 text-center">
          Featured Bouquets
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <div className="overflow-hidden">
              <img
                src="/images/bouquet1.webp"
                alt="Small seasonal bouquet"
                className="w-full h-60 object-cover hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-5">
              <h3 className="font-semibold text-lg">Small Bouquet</h3>
              <p className="text-gray-600 mt-2">
                Includes mason jar, fresh seasonal flowers,
                and handwritten note.
              </p>
              <p className="mt-3 font-semibold">$40 + $5 shipping</p>
            </div>

          </div>


          {/* Card 2 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <div className="overflow-hidden">
              <img
                src="/images/bouquet5.webp"
                alt="Large bouquet"
                className="w-full h-60 object-cover hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-5">
              <h3 className="font-semibold text-lg">Large Bouquet</h3>
              <p className="text-gray-600 mt-2">
                Perfect for birthdays and celebrations.
                Comes with vase and note.
              </p>
              <p className="mt-3 font-semibold">$60 with delivery</p>
            </div>

          </div>


          {/* Card 3 */}
          <div className="bg-white shadow-lg rounded-xl overflow-hidden hover:-translate-y-2 hover:shadow-2xl transition duration-300">

            <div className="overflow-hidden">
              <img
                src="/images/bouquet9.webp"
                alt="Premium arrangement"
                className="w-full h-60 object-cover hover:scale-110 transition duration-500"
              />
            </div>

            <div className="p-5">
              <h3 className="font-semibold text-lg">
                Premium Arrangements
              </h3>
              <p className="text-gray-600 mt-2">
                Luxury floral designs using specialty flowers
                like peonies and ranunculus.
              </p>
              <p className="mt-3 font-semibold">
                Custom quote required
              </p>
            </div>

          </div>

        </div>

      </section>


      {/* Flower Gallery */}
      <section className="bg-amber-50 py-16">

        <div className="max-w-6xl mx-auto px-6">

          <h2 className="text-3xl font-bold text-center mb-10">
            Our Flower Gallery
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">

            <div className="overflow-hidden rounded-lg">
              <img src="/images/bouquet2.webp" className="h-40 w-full object-cover hover:scale-110 transition duration-300" alt="bouquet"/>
            </div>

            <div className="overflow-hidden rounded-lg">
              <img src="/images/bouquet3.webp" className="h-40 w-full object-cover hover:scale-110 transition duration-300" alt="bouquet"/>
            </div>

            <div className="overflow-hidden rounded-lg">
              <img src="/images/bouquet4.webp" className="h-40 w-full object-cover hover:scale-110 transition duration-300" alt="bouquet"/>
            </div>

            <div className="overflow-hidden rounded-lg">
              <img src="/images/bouquet6.webp" className="h-40 w-full object-cover hover:scale-110 transition duration-300" alt="bouquet"/>
            </div>

            <div className="overflow-hidden rounded-lg">
              <img src="/images/bouquet7.webp" className="h-40 w-full object-cover hover:scale-110 transition duration-300" alt="bouquet"/>
            </div>

            <div className="overflow-hidden rounded-lg">
              <img src="/images/bouquet10.webp" className="h-40 w-full object-cover hover:scale-110 transition duration-300" alt="bouquet"/>
            </div>

            <div className="overflow-hidden rounded-lg">
              <img src="/images/bouquet11.webp" className="h-40 w-full object-cover hover:scale-110 transition duration-300" alt="bouquet"/>
            </div>

            <div className="overflow-hidden rounded-lg">
              <img src="/images/bouquet12.webp" className="h-40 w-full object-cover hover:scale-110 transition duration-300" alt="bouquet"/>
            </div>

          </div>

        </div>

      </section>


      {/* Delivery Info */}
      <section className="max-w-4xl mx-auto px-6 py-16 text-center">

        <h2 className="text-3xl font-bold mb-4">
          Delivery Information
        </h2>

        <p className="text-gray-600 mb-2">
          Orders require at least <strong>1 day advance notice</strong>.
        </p>

        <p className="text-gray-600">
          Same-day delivery available for an additional
          <strong> $20 surcharge</strong>.
        </p>

      </section>

    </main>
  );
}