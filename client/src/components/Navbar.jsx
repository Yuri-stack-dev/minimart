function Navbar() {
  return (
    <nav className="bg-green-700 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">Mama Mugo Investment</h1>

        <ul className="flex gap-8">
          <li className="cursor-pointer hover:text-green-200">Home</li>
          <li className="cursor-pointer hover:text-green-200">Products</li>
          <li className="cursor-pointer hover:text-green-200">About</li>
          <li className="cursor-pointer hover:text-green-200">Contact</li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;