import Header from "../../components/header/Header";
import BackgroundImg from "../../assets/background.png"
import { IoMicOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";

export default function HeroSec() {
  return (
    <div>
         <div className="relative w-full h-screen overflow-hidden">
                
                {/* bg */}
                <div className="absolute inset-0 bg-cover bg-center scale-x-[-1]"
                  style={{ backgroundImage: `url(${BackgroundImg})` }}>
                </div>
                 
                 {/* Header */}
                <div className="relative z-10">
                  <Header />
                </div>
                

                {/* search  */}
                <div className="overflow-hidden absolute  top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2  lg:w-134 md:w-120
        h-12  rounded-[50px] flex items-center justify-between bg-white">
                  <div>
                    <input type="text"
                      placeholder="Search "
                      className="placeholder-[#22222280] md:px-6 h-full placeholder:text-sm pl-6 "
                    />
                  </div>
                  <div className="flex items-center gap-3  ">
                    <IoMicOutline color="#22222280" className="text-xl" />
                    <button className="bg-[#D9176C] w-17.5 h-14.75 flex items-center justify-center "><CiSearch className="text-3xl text-white" /> </button>
                  </div>
        
                </div>
        
              </div>
    </div>
  )
}
