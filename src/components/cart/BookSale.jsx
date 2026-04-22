import { MdOutlineShoppingCart } from "react-icons/md";
import Rate from '../../assets/stars.png'


export default function BookSale({ BookImage, Heading, Author, PriceBefore, Price, Time }) {

    return (
        <div className='w-120 h-73.5  bg-[#3B2F4A] rounded-lg flex gap-4 items-center'>
            <div className="w-65 h-66 pl-4">
                <img
                    src={BookImage}
                    className="w-full h-full rounded-lg"
                />
            </div>
            <div className=' w-88.25 h-66 flex flex-col gap-2.5'>

                <div className="flex flex-col">

                    <h1 className="font-bold text-[18px] text-white ">{Heading}</h1>
                    <p className="text-sm">
                        <span className="text-gray-400 font-normal text-[12px]  ">Author: </span>
                        <span className="text-white font-normal text-[12px]">{Author}</span>
                    </p>
                </div>


                <div className='flex flex-col justify-between pt-4'>
                    <div>
                        <img src={Rate} alt="" />
                        <p className="text-sm">
                            <span className="text-[#FFFFFF4D]">Rate: </span>
                            <span className="text-white">4.2</span>
                        </p>
                    </div>
                    <div className="flex items-center pt-[22.5px] gap-[5.5px]">

                        <p className=" text-[14px] text-[#FFFFFF4D] leading-tight text-center " >{PriceBefore}
                        </p>
                        <h1 className="font-[22px] pl-2 text-[22px] leading-tight text-white text-center " >{Price}</h1>
                    </div>
                    <div className="h-1 rounded-lg w-37.5 mb-2 mt-4 bg-[#EAA451]"></div>
                    <p className=" text-[#FFFFFF80] text-[12px]">{Time}</p>

                </div>

                

                    <div className="flex justify-end pr-4">

                        <button className="w-12 h-12 p-3 bg-[#D9176C]  text-white rounded-lg flex items-center justify-center transition">
                            <MdOutlineShoppingCart className="w-5 h-5" />

                        </button>
                    </div>
                

            </div>
        </div>
    )
}