export default function Contact() {
  return (
    <main className="p-10 max-w-5xl mx-auto">

      {/* Page Title */}
      <h1 className="text-4xl font-bold mb-6 text-center">
        Contact & Orders
      </h1>

      <p className="text-gray-600 text-center mb-12">
        To place an order or request a custom floral arrangement,
        please contact us using the information below.
      </p>

      {/* Contact Cards */}
      <div className="grid md:grid-cols-3 gap-8">

        {/* Email */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition text-center">
          <h2 className="text-xl font-semibold mb-2">Email</h2>
          <p className="text-gray-600">hello@sloflowershop.com</p>
        </div>

        {/* Phone */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition text-center">
          <h2 className="text-xl font-semibold mb-2">Phone</h2>
          <p className="text-gray-600">(805) 555-1234</p>
        </div>

        {/* Location */}
        <div className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-1 transition text-center">
          <h2 className="text-xl font-semibold mb-2">Location</h2>
          <p className="text-gray-600">San Luis Obispo, California</p>
        </div>

      </div>

      {/* Delivery Info */}
      <section className="mt-14 text-center">

        <h2 className="text-2xl font-bold mb-4">
          Delivery Information
        </h2>

        <p className="mb-2 text-gray-600">
          Orders require at least <strong>1 day advance notice</strong>.
        </p>

        <p className="text-gray-600">
          Same-day delivery may be available for an additional
          <strong> $20 surcharge</strong>.
        </p>

      </section>

    </main>
  );
}