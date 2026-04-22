import { MdOutlineShoppingCart } from "react-icons/md";
import { IoIosHeartEmpty } from "react-icons/io";
import Rate from '../../assets/stars.png' 


export default function BookCard({BookImage,Heading,Author,Info,Price}) {
   
  return (
    <div className='w-162 h-86 bg-white flex justify-around items-center'>
        <div className="w-44 h-66">
                <img
                    src={BookImage}
                    className="w-full h-full object-cover rounded-lg"
                />
            </div>
         <div className='rightpart container w-88.25 h-66 flex flex-col gap-2.5'>
          <h1 className="font-bold text-[18px]leading-[100%] tracking-[0px] font-sans">{Heading}</h1>
         <p className="text-sm">
        <span className="text-gray-400 font-normal text-[14px]  font-sans">Author: </span>
        <span className="text-black font-semibold text-[16px] font-sans">{Author}</span>
        </p>
        <p className="font-normal text-[15px]  font-sans text-black/30 mb-4 " >{Info}</p>

        <div className='flex justify-between'>
          <div>
        <img src={Rate} alt="" />
        <p className="text-sm">
        <span className="text-gray-400">Rate: </span>
        <span className="text-black">4.2</span>
        </p>
        </div>
        <h1 className="font-semibold text-[26px] leading-tight text-center font-sans" >{Price}</h1>
        </div>

        <div className='flex justify-between' >
        <button className="w-72.25 h-12 px-4 py-3 rounded-lg flex items-center justify-center gap-2.5 text-white bg-[#D9176C] text-whitefont-semibold text-[16px] font-sans">
               <span>Add to Cart</span>
               <MdOutlineShoppingCart className="w-5 h-5" />
      </button>
    <button className="w-12 h-12 p-3 bg-white border border-[#D9176C] rounded-lg flex items-center justify-center transition">
     <IoIosHeartEmpty className="w-5 h-5"/>
      
    </button>
    </div>

         </div>
    </div>
  )
}