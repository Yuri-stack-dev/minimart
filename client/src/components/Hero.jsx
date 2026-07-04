function Hero() {
  return (
    <section className="relative h-screen">
      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=2070&auto=format&fit=crop"
        alt="Fresh groceries"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <p className="text-orange-400 font-semibold uppercase tracking-widest">
            Welcome to
          </p>

          <h1 className="text-5xl md:text-7xl font-bold">
  Mama Mugo Investment
</h1>

<p className="mt-6 max-w-xl text-lg text-gray-200">
  Your trusted neighborhood minimart in Kikuyu, Kiambu County.
  Fresh groceries, beverages, and household essentials at affordable prices.
</p>

          <div className="mt-8 flex gap-4">
            <button className="bg-orange-500 hover:bg-orange-600 px-8 py-3 rounded-lg font-semibold transition">
              Shop Now
            </button>

            <button className="border border-white hover:bg-white hover:text-black px-8 py-3 rounded-lg transition">
              Contact Us
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;