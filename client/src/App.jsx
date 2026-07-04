import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-5xl font-bold text-gray-800">
          Welcome to MiniMart
        </h2>

        <p className="mt-4 text-lg text-gray-600">
          Fresh groceries delivered to your doorstep.
        </p>

        <div className="mt-8 flex gap-4">
          <button className="bg-green-700 text-white px-6 py-3 rounded-lg hover:bg-green-800">
            Shop Now
          </button>

          <button className="border border-green-700 text-green-700 px-6 py-3 rounded-lg hover:bg-green-50">
            View Products
          </button>
        </div>
      </main>
    </>
  );
}

export default App;