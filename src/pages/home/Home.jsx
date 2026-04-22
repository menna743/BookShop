import BookInfo from "../cart/BookInfo";
import HeroSec from "../../components/heroSec/HeroSec";
import Categories from "../../components/categories/Categories";
import BestSeller from "../../components/bestSeller/BestSeller";
import FlashSale from "../../components/flashSale/FlashSale";
import Footer from "../../components/footer/Footer";




export default function Home() {
  return (

    <div >
      <HeroSec/>

      <Categories/>

      <BestSeller/>

      <BookInfo/>

      <FlashSale/>

      <Footer/>
      
    </div>
  )
}
