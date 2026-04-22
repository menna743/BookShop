import Timer from "../../assets/Timer.png"
import BookShop from "../../pages/cart/BookShop"



export default function FlashSale() {
  return (
    <div className="w-full h-176.5  bg-[#F5F5F5]">
        {/* Up */}
        <div className="flex justify-between">
        <div>
            <h1 className="font-bold text-[26px]  font-sans pt-29 ml-8 mb-4 ">Flash Sale</h1>
            <p className="text-[#22222280] ml-8 text-[16px] font-normal">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et <br /> ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
        </div>

        <div className="items-center pt-29">
           <img src={Timer} alt="" />
        </div>

        </div>

        {/* Down */}
        <div>
            <BookShop/>
        </div>
    </div>
  )
}
