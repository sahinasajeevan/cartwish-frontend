import React from 'react'
import { Route,Routes } from 'react-router-dom'
import HomePage from '../Home/HomePage.jsx'
import ProductPage from '../Products/ProductPage.jsx'
import SingleProductPage from '../SingleProduct/SingleProductPage.jsx'
import CartPage from '../Cart/CartPage.jsx'
import MyOrderPage from '../MyOrder/MyOrderPage'
import LoginPage from '../Authentication/LoginPage.jsx'
import SignupPage from '../Authentication/SignupPage.jsx'
import Logout from '../Authentication/Logout.jsx'

const Routing = ({addToCart}) => {
  return (
   <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/products" element={<ProductPage />} />
     <Route path="/product/:id" element={<SingleProductPage addToCart={addToCart}/>} />
      <Route path="/signup" element={<SignupPage />} />
       <Route path="/login" element={<LoginPage />} />
        <Route path="/cart" element={<CartPage />} />
         <Route path="/myorders" element={<MyOrderPage />} />
         <Route path="/logout" element ={<Logout />} />
   </Routes>
  )
}

export default Routing