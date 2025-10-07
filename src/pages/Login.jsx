import { useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { FaApple, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom";  // ✅ import Link

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div
      className="min-h-screen w-full flex items-center justify-end bg-cover bg-center relative"
      style={{ backgroundImage: "url('/images/bg.jpg')" }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Branding */}
      <div className="absolute top-6 left-6 z-10">
        <h1 className="text-2xl font-bold text-white">
          Maven<span className="text-red-600">Aide</span>
        </h1>
      </div>

      {/* Login form on the RIGHT */}
      <div className="relative z-10 w-full max-w-md bg-white rounded-2xl shadow-lg p-8 mr-12">
        <h2 className="font-bricolage text-3xl font-bold mb-6">Log in</h2>

        {/* Email input */}
        <div className="mb-4">
          <label className="block text-gray-400 text-sm mb-2">Email ID</label>
          <input
            type="email"
            placeholder="Enter your Email ID"
            className="w-full px-0 py-2 border-0 border-b-2  focus:outline-none"
          />
        </div>

        {/* Password input */}
        <div className="mb-4">
          <label className="block text-gray-400 text-sm mb-2">Password</label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Enter your Password"
              className="w-full px-0 py-2 border-0 border-b-2 focus:border-gray-200 focus:ring-0 outline-none"
            />
            <button
              type="button"
              className="absolute inset-y-0 right-0 flex items-center text-gray-500"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FiEyeOff size={20} /> : <FiEye size={20} />}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className=" font-bricolage flex items-center justify-between mb-6 text-sm">
          <label className="flex items-center space-x-2">
            <input type="checkbox" className="w-4 h-4" />
            <span>Remember Me</span>
          </label>
          <a href="#" className="text-gray-500 hover:underline">
            Forgot password?
          </a>
        </div>

        {/* Login button */}
        <button className=" font-bricolage w-full bg-gray-100 text-black py-2 rounded-lg font-semibold hover:bg-gray-300 transition">
          Login to Continue
        </button>

        {/* Divider */}
        <div className="flex items-center my-6">
          <div className="flex-grow h-px bg-gray-300"></div>
          <span className="px-3 text-gray-500 text-sm">OR</span>
          <div className="flex-grow h-px bg-gray-300"></div>
        </div>

        {/* Social logins */}
        <div className="flex justify-center space-x-4 mb-6">
          <button className="p-3  rounded-lg hover:bg-gray-100">
            <FcGoogle size={27} />
          </button>
          <button className="p-3  rounded-lg hover:bg-gray-100">
            <FaApple size={27} />
          </button>
          <button className="p-3  rounded-lg hover:bg-gray-100 text-blue-600">
            <FaFacebook size={27} />
          </button>
          <button className="p-3 rounded-lg hover:bg-gray-100 text-blue-700">
            <FaLinkedin size={27} />
          </button>
        </div>

        {/* Signup link */}
        <p className=" font-bricolage text-center font-bold text-1xl ">
          Don’t have an account?{" "}
          <Link to="/signup" className="text-blue-600 font-bold hover:underline">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}
