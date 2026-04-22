import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./pages/home/Home";
import About from "./pages/about/About"
import SignUp from "./pages/auth/SignUp"
import SignIn from "./pages/auth/SignIn"
import Cart from "./pages/cart/Cart"
import ProductDetailes from "./pages/productDetails/ProductDetails"
import Profile from "./pages/profile/Profile"
import Shop from "./pages/shop/Shop"
import Whishlist from "./pages/wishlist/Whishlist";





export default function App() {
  return (
	<div>
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/signup" element={<SignUp/>}/>
      <Route path="/signin" element={<SignIn/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/productdetails" element={<ProductDetailes/>}/>
      <Route path="/profile" element={<Profile/>}/>
      <Route path="/shop" element={<Shop/>}/>
      <Route path="/wishlist" element={<Whishlist/>}/>
    </Routes>
    </BrowserRouter>
  </div>
  )
}
