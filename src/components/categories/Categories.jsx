import { FaCaravan } from "react-icons/fa";
import { MdPayment } from "react-icons/md";
import { GiReturnArrow } from "react-icons/gi";
import { RiCustomerService2Line } from "react-icons/ri";

export default function Categories() {
    return (
        <div>

            <div className="w-full lg:h-101.75 md:h-140 sm:h-220 bg-[#F5F5F5] grid lg:grid-cols-4 md:grid-cols-2 sm:grid-cols-1 pt-35 pb-35 pr-15 pl-15 gap-15.25">
                <div className="flex flex-col gap-3" >
                    <FaCaravan color="#22222280" className="text-2xl  " />
                    <span className="text-[#222222] font-bold">Fast & Reliable Shipping</span>
                    <p className="text-style">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
                </div>
                <div className="flex flex-col gap-3" >
                    <MdPayment color="#22222280" className="text-2xl " />
                    <span className="text-[#222222] font-bold">Secure Payment</span>
                    <p className="text-style">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
                </div>
                <div className="flex flex-col gap-3" >
                    <GiReturnArrow color="#22222280" className="text-2xl " />
                    <span className="text-[#222222] font-bold">Easy Returns</span>
                    <p className="text-style">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
                </div>
                <div className="flex flex-col gap-3" >
                    <RiCustomerService2Line color="#22222280" className="text-2xl " />
                    <span className="text-[#222222] font-bold">24/7 Customer Support</span>
                    <p className="text-style">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
                </div>
            </div>
        </div>
    )
}
