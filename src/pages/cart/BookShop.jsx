import BookSale from '../../components/cart/BookSale'
import b1 from '../../assets/b1.png'
import { IoIosArrowDropleft } from "react-icons/io";
import { IoIosArrowDropright } from "react-icons/io";


export default function BookShop() {
    return (
        <div className='flex flex-col  lg:flex-row  lg:h-auto  justify-center items-center  '>
            <IoIosArrowDropleft className=' w-14 h-14 pr-4 hidden md:block' />
            <div className='flex flex-col  lg:flex-row md:flex-wrap  items-center justify-center gap-10'>
                <BookSale BookImage={b1} Heading="Rich Dad And Poor Dad" Author="Robert T. Kiyosanki" PriceBefore="45.00$" Price="30.00$" Time="4 books left" />
                <BookSale BookImage={b1} Heading="Rich Dad And Poor Dad" Author="Robert T. Kiyosanki" PriceBefore="45.00$" Price="30.00$" Time="4 books left" />
            </div>
            <IoIosArrowDropright className='w-14 h-14 pl-4 hidden md:block'/>

        </div>
    )
}
