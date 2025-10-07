import { MagnifyingGlassIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="w-full flex items-center justify-between px-8 py-4 bg-white shadow-sm">
      {/* logo */}
      <div className="flex items-center space-x-1">
        <span className="text-2xl font-bold">Maven</span>
        <span className="text-2xl font-bold text-red-600">Aide</span>
      </div>

      {/* middle nav */}
      <div className="flex items-center space-x-20">
        <button className="text-gray-700 hover:text-black">Explore</button>

        {/* search bar */}
        <div className="relative w-96">
          <input
            type="text"
            className="w-full pl-10 pr-4 py-1.5 rounded-full border border-gray-300 
                       focus:outline-none focus:ring-2 focus:ring-red-500 transition text-sm"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center">
            <MagnifyingGlassIcon className="w-4 h-4 text-gray-500" />
          </div>
        </div>

        {/* Cart icon */}
        <ShoppingCartIcon className="w-6 h-6 text-gray-600 hover:text-black cursor-pointer transition" />
      </div>

      {/* login Side */}
      <div className="flex items-center space-x-3">
        <Link
          to="/login"
          className="px-4 py-2 rounded-full border border-gray-300 hover:bg-gray-100 transition"
        >
          Login
        </Link>
        <Link
          to="/signup"
          className="px-4 py-2 rounded-full bg-gray-100 hover:bg-gray-200 transition"
        >
          Get Started
        </Link>
      </div>
    </nav>
  );
}
