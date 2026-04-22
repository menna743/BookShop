import { PiBookBookmarkLight } from "react-icons/pi";
import { Link } from "react-router-dom";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { BiWorld } from "react-icons/bi";
import { MdKeyboardArrowRight } from "react-icons/md";



export default function Footer() {
  return (
    <div className="w-full h-92.5 bg-[#3B2F4A] flex flex-col justify-center ">
      {/* up */}
      <div className="flex justify-between">
        {/* Right */}
        <div>
          <div className=" h-22 flex  items-center gap-2">
            <div className=" flex items-center gap-2 ml-35">
              <PiBookBookmarkLight color="white" size={28} />
              <p className=" text-white font-normal text-base">BookShop</p>
              <p className="text-white">|</p>
            </div>
            <nav >
              <ul className="flex gap-10 text-white">
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/shop">Books</Link>
                </li>
                <li>
                  <Link to="/about">About</Link>
                </li>
              </ul>
            </nav>


          </div>
        </div>
        {/* left */}
        <div className=" items-center pr-18 gap-6 hidden md:flex">
          <FaFacebook className="text-2xl text-white" />
          <FaInstagram className="text-2xl text-white" />
          <FaYoutube className="text-2xl text-white" />
          <FaXTwitter className="text-2xl text-white" />

        </div>





      </div>

      <div className="w-290  ml-34 h-px bg-[#FFFFFF80]">

      </div>

      {/* Down */}
      <div className="flex pt-6 justify-between">
        <div className=" ml-35">
          <p className="text-[#FFFFFF80] text-[16px] font-normal "> Developed By EraaSoft @2024 Copy Rights Reserved@2024</p>
        </div>
        {/* Left */}
        <div className="hidden md:flex items-center pr-18 gap-4">
          <BiWorld className="text-2xl text-white" />
          <div className="relative w-32">
  <input
    type="text"
    placeholder="English"
    className="w-full h-7.25 bg-transparent border border-white/30 rounded-lg px-4 pr-10 text-white placeholder-white/50 outline-none"
  />
  <MdKeyboardArrowRight className="absolute right-2 top-1/2 -translate-y-1/2 text-white text-lg" />
</div>
        </div>
      </div>
    </div>
  )
}
