import HeroSecCopy from "../../components/heroSec/HeroSecCopy";
import { LiaEyeSolid } from "react-icons/lia";
import Google from '../../assets/Google.png';
import Facebook from '../../assets/Facebook.png';
import Footer from "../../components/footer/Footer";
import { Link } from "react-router-dom";

export default function SignUp() {
  return (
    <div className="w-full flex flex-col items-center justify-center">

      <div className="w-full">
        <HeroSecCopy />
      </div>

      <div className="bg-white rounded-2xl p-8 w-full max-w-md h-370">

        <h1 className="text-[16px] font-semibold text-[#D9176C] text-center mb-6">
          Create Account
        </h1>

        {/* First + Last Name */}
        <div className="flex gap-3 mb-4">
          <input
            type="text"
            placeholder="First Name"
            className="w-1/2 h-10 px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#D9176C] focus:ring-2 focus:ring-pink-100"
          />
          <input
            type="text"
            placeholder="Last Name"
            className="w-1/2 h-10 px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#D9176C] focus:ring-2 focus:ring-pink-100"
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#D9176C] focus:ring-2 focus:ring-pink-100"
          />
        </div>

        {/* Password */}
        <div className="mb-4 relative">
          <input
            type="password"
            placeholder="Password"
            className="w-full h-10 px-3 pr-10 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#D9176C] focus:ring-2 focus:ring-pink-100"
          />
          <LiaEyeSolid className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
        </div>

        {/* Confirm Password */}
        <div className="mb-4 relative">
          <input
            type="password"
            placeholder="Confirm password"
            className="w-full h-10 px-3 pr-10 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#D9176C] focus:ring-2 focus:ring-pink-100"
          />
          <LiaEyeSolid className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 cursor-pointer" />
        </div>

        {/* Terms */}
        <div className="flex items-center gap-2 mb-5 text-sm text-gray-500">
          <input type="checkbox" className="accent-[#D9176C] w-4 h-4" />
          <span>
            Agree with{" "}
            <span className="text-[#D9176C] cursor-pointer hover:underline">
              Terms & Conditions
            </span>
          </span>
        </div>

        {/* Sign Up button */}
        <button className="w-full h-11 bg-[#D9176C] hover:bg-pink-700 text-white font-medium rounded-lg text-sm transition mb-4 shadow-md">
          Sign Up
        </button>

        {/* Login */}
        <p className="text-center text-sm text-gray-500 mb-4">
          Already have an account?{" "}
          <Link to="/signin" className="text-[#D9176C] font-semibold cursor-pointer hover:underline">
            Login
          </Link>
        </p>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Google */}
        <button className="w-full h-10 flex items-center justify-center gap-2 border border-gray-200 rounded-lg text-sm font-medium text-[#222222] hover:bg-gray-50 mb-3 shadow-sm">
          <img src={Google} className="w-5 h-5" />
          Sign up with Google
        </button>

        {/* Facebook */}
        <button className="w-full h-10 flex items-center justify-center gap-2 border border-gray-200 rounded-lg text-sm font-medium text-[#222222] hover:bg-gray-50 shadow-sm">
          <img src={Facebook} className="w-5 h-5" />
          Sign up with Facebook
        </button>

      </div>

      <Footer />
    </div>
  );
}