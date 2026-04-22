import b1 from "../../assets/b1.png";
import b2 from "../../assets/b2.jpg";
import b3 from "../../assets/b3.png";
import b4 from "../../assets/b4.jpg";
import b5 from "../../assets/b5.jpg";
import b6 from "../../assets/b6.jpg";
import b7 from "../../assets/b7.jpg";
import b8 from "../../assets/b8.png";

export default function BestSeller() {
  return (
    <div>
      <div className="h-198.75 w-full bg-[#3B2F4A] flex flex-col justify-center items-center">

        {/* Title */}
        <div className="flex flex-col pb-2 justify-center items-center">
          <span className="text-white font-semibold">Best Seller</span>
          <p className="text-[#FFFFFF80] text-[16px] font-normal">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Mauris et <br /> ultricies est. Aliquam in justo varius, sagittis neque ut, malesuada leo.</p>
        </div>

        {/* Books */}
        <div className="w-full overflow-hidden py-20">

          <div className="flex items-center gap-8 w-max">

            <div className="w-43.25 h-65 rounded-xl overflow-hidden">
              <img src={b1} className="w-full h-full object-cover" />
            </div>

            <div className="w-43.25 h-65 rounded-xl overflow-hidden">
              <img src={b2} className="w-full h-full object-cover" />
            </div>

            <div className="w-43.25 h-65 rounded-xl overflow-hidden">
              <img src={b3} className="w-full h-full object-cover" />
            </div>

            <div className="w-43.25 h-65 rounded-xl overflow-hidden">
              <img src={b4} className="w-full h-full object-cover" />
            </div>

            <div className="w-43.25 h-65 rounded-xl overflow-hidden">
              <img src={b5} className="w-full h-full object-cover" />
            </div>

            <div className="w-43.25 h-65 rounded-xl overflow-hidden">
              <img src={b6} className="w-full h-full object-cover" />
            </div>

            <div className="w-43.25 h-65 rounded-xl overflow-hidden">
              <img src={b7} className="w-full h-full object-cover" />
            </div>

            <div className="w-43.25 h-65 rounded-xl overflow-hidden">
              <img src={b8} className="w-full h-full object-cover" />
            </div>

          </div>

        </div>

        {/* Button */}
        <div>
          <button className="w-45 h-12 mt-10 bg-[#d9176c] text-white px-4 py-3 rounded-lg">
            Shop now
          </button>
        </div>
      </div>
    </div>
  )
}
