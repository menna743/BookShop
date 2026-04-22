import HeroSecCopy from "../../components/heroSec/HeroSecCopy";
import { LiaEyeSolid } from "react-icons/lia";
import Google from '../../assets/Google.png'
import Facebook from '../../assets/Facebook.png'
import Footer from "../../components/footer/Footer";
import { Link } from "react-router-dom";

export default function Login() {

  return (
    <div className="w-full  flex flex-col items-center justify-center ">
      <div className="w-full">

        <HeroSecCopy />
      </div>

      <div className="bg-white h-370 rounded-2xl p-8 w-xl max-w-md mt-8">

        <h1 className="text-[16px] font-semibold text-[#D9176C] text-center mb-6">
          Welcome Back!
        </h1>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-[#222222] mb-1">
            Email
          </label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="w-full h-10 px-3 border border-gray-300 rounded-lg text-sm outline-none focus:border-[#D9176C] focus:ring-2 focus:ring-pink-100"
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-[#222222] mb-1">
            Password
          </label>
          <div className="relative">
            <input
              type={"password"}
              placeholder="Enter password"
              className="w-full h-10 px-3 pr-10 border border-gray-300 rounded-lg text-sm outline-none focus:border-pink-500 focus:ring-2 focus:ring-pink-100"
            />
            <button
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#222222] hover:text-gray-600 text-base"
            >
              <LiaEyeSolid />

            </button>
          </div>
        </div>

        {/* Remember me + Forgot */}
        <div className="flex items-center justify-between mb-5">
          <label className="flex items-center gap-2 text-sm text-[#222222] cursor-pointer">
            <input type="checkbox" className="accent-pink-600 w-4 h-4" />
            Remember me
          </label>
          <button className="text-sm text-[#D9176C] hover:underline">
            Forget password?
          </button>
        </div>

        {/* Login button */}
        <button className="w-full h-11 bg-[#D9176C] hover:bg-pink-700 active:scale-99 text-white font-medium rounded-lg text-sm transition-colors mb-4  shadow-md shadow-pink-300">
          Log In
        </button>

        {/* Signup */}
        <p className="text-center text-sm text-gray-500 mb-4">
          Don't have an account?{" "}
          <Link to="/Signup" className="text-pink-600 font-semibold hover:underline">
            Signup
          </Link>
        </p>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1 h-px bg-gray-200" />
          <span className="text-xs text-gray-400">or</span>
          <div className="flex-1 h-px bg-gray-200" />
        </div>

        {/* Google */}
        <button className="w-full h-10 flex items-center justify-center gap-2 border border-gray-200 rounded-lg text-sm font-medium text-[#222222] hover:bg-gray-50 transition-colors mb-3 shadow-md">
          <img src={Google} alt="" className="w-f h-5" />
          Login with Google
        </button>

        {/* Facebook */}
        <button className="w-full h-10 flex items-center justify-center gap-2 border border-gray-200 rounded-lg text-sm font-medium text-[#222222] hover:bg-gray-50 transition-colors shadow-md">
          <img src={Facebook} alt="" className="w-5 h-5" />
          Login with Facebook
        </button>

      </div>

      <Footer/>
    </div>
  );
}