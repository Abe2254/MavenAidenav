import { useState } from "react";
import { FaApple, FaFacebook, FaLinkedin } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { Link } from "react-router-dom";

export default function SignUp() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Add signup logic here
  };

  const handleSocialLogin = (provider) => {
    console.log(`Login with ${provider}`);
    // Add  social login logic here
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex items-center justify-end"
      style={{ backgroundImage: "url('/images/bg.jpg')" }}
    >
      {/* Overlay */}
      {/* 
      
      {/* Branding */}
      <div className="absolute top-6 left-6 z-10">
        <h1 className="text-2xl font-bold text-white">
          Maven<span className="text-red-600">Aide</span>
        </h1>
      </div>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 m-6">
        <h1 className="text-4xl font-bold text-gray-900 mb-8 font-bricolage">
          Sign up
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Name  */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="firstName"
                className="block text-gray-400 text-sm mb-2"
              >
                First Name
              </label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Enter First name"
                required
                className="w-full px-0 py-2 border-0 border-b-2 focus:border-gray-200 focus:ring-0 outline-none"
              />
            </div>
            <div>
              <label
                htmlFor="lastName"
                className="block text-gray-400 text-sm mb-2"
              >
                Last Name
              </label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Enter Lastname"
                required
                className="w-full px-0 py-2 border-0 border-b-2 focus:border-gray-200 focus:ring-0 outline-none"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label
              htmlFor="email"
              className="block text-gray-400 text-sm mb-2"
            >
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your Email ID"
              required
              className="w-full px-0 py-2 border-0 border-b-2 focus:border-gray-200 focus:ring-0 outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="password"
              className="block text-gray-400 text-sm mb-2"
            >
              Password
            </label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your Password"
                required
                minLength={8}
                className="w-full px-0 py-2 border-0 border-b-2 focus:border-gray-200 focus:ring-0 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <FiEyeOff size={18} />
                ) : (
                  <FiEye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="confirmPassword"
              className="block text-gray-400 text-sm mb-2"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                id="confirmPassword"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Enter your Password"
                required
                minLength={8}
                className="w-full px-0 py-2 border-0 border-b-2 focus:border-gray-200 focus:ring-0 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors"
                aria-label={
                  showConfirmPassword
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
              >
                {showConfirmPassword ? (
                  <FiEyeOff size={18} />
                ) : (
                  <FiEye size={18} />
                )}
              </button>
            </div>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="font-bricolage w-full bg-gray-200 text-black py-4 rounded-lg font-semibold hover:bg-gray-300 transition"
          >
            Create account
          </button>
        </form>

        {/* Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-gray-300"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-white text-gray-500 font-medium">OR</span>
          </div>
        </div>

        {/* Social Login Buttons */}
        <div className="flex justify-center gap-4 mb-6">
          <button
            type="button"
            onClick={() => handleSocialLogin("Google")}
            className="p-3  rounded-lg hover:bg-gray-100hover:shadow-md flex items-center justify-center transition-all duration-200"
            aria-label="Sign up with Google"
          >
            <FcGoogle size={27} />
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin("Apple")}
            className="p-3  rounded-lg hover:bg-gray-100hover:border-gray-300 hover:shadow-md flex items-center justify-center transition-all duration-200"
            aria-label="Sign up with Apple"
          >
            <FaApple size={27} />
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin("Facebook")}
            className="p-3  rounded-lg hover:bg-gray-100 text-blue-600 hover:border-gray-300 hover:shadow-md flex items-center justify-center transition-all duration-200"
            aria-label="Sign up with Facebook"
          >
              <FaFacebook size={27} />
          </button>

          <button
            type="button"
            onClick={() => handleSocialLogin("LinkedIn")}
            className="p-3  rounded-lg hover:bg-gray-100 text-blue-700 hover:border-gray-300 hover:shadow-md flex items-center justify-center transition-all duration-200"
            aria-label="Sign up with LinkedIn"
          >
          <FaLinkedin size={27} />
          </button>
        </div>

        {/* Login Link */}
        <p className="font-bricolage text-center font-bold text-sm">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 font-bold hover:underline transition-colors"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}