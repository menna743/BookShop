import Header from "../../components/header/Header";
import BackgroundImg from "../../assets/background.png"
import { IoMicOutline } from "react-icons/io5";
import { CiSearch } from "react-icons/ci";

export default function HeroSec() {
  return (
    <div>
         <div className="relative w-full h-84.5 overflow-hidden">
                
                {/* bg */}
                <div className="absolute inset-0 bg-cover bg-center scale-x-[-1]"
                  style={{ backgroundImage: `url(${BackgroundImg})` }}>
                </div>
                 
                 {/* Header */}
                <div className="relative z-10">
                  <Header />
                </div>
                

               
        
              </div>
    </div>
  )
}
