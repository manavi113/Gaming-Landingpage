import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
 import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from './Component/Navbar/Navbar';
 import Home from './Pages/Home';
import CartPage from './Pages/CartPage';
import { WishlistProvider } from "./context/WishlistContext";
import Shop from './Pages/Shop';
import ProductDetails from './Pages/ProductDetails';
import Checkout from './Pages/Checkout';
import WishlistPage from './Pages/WhishlistPage';



function App() {
 

  return (
    <>
 <CartProvider>
      <BrowserRouter>
        <Navbar/>
        <Routes>
          <Route path="/" element={<Home/>}/>
  <Route path="/shop" element={<Shop/>}/>
  <Route path="/product/:id" element={<ProductDetails/>}/>
  <Route path="/cart" element={<CartPage/>}/>
  <Route path="/wishlist" element={<WishlistPage/>}/>
  <Route path="/checkout" element={<Checkout/>}/>
        </Routes>
      </BrowserRouter>
    </CartProvider>
    
       
    </>
  )
}

export default App
