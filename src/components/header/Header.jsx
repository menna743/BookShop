import { PiBookBookmarkLight } from "react-icons/pi";
import { Link } from "react-router-dom";
import { MdOutlineFavoriteBorder } from "react-icons/md";
import { MdOutlineShoppingCart } from "react-icons/md";
import SharedBtn from "../sharedBtn/SharedBtn";



export default function Header() {
  return (
<div className="flex w-full  items-center justify-between bg-white/20 md:px-10 lg:px-20">

       {/* Right  */}
    <div className=" w-full h-22  flex gap- items-center gap-2">
      <div className=" flex items-center gap-2 ml-35">
        <PiBookBookmarkLight color="white" size={28} />
        <p className=" text-white font-normal text-base">BookShop</p>
        <p className="text-white md:none">|</p>
      </div>
      <nav className="hidden md:block" >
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
       {/* Left */}
      <div className="flex items-center gap-3 md:gap-3 mr-35  ">
        <SharedBtn className="primary-btn md:text-base px-3 md:px-4" to="/signin" text="log in"/>
        <SharedBtn className="main-btn md:text-base px-3 md:px-4" to="/signup" text="sign up" />
      </div>

</div>
  )
}
