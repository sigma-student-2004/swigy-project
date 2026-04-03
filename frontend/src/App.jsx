import React, { useState } from 'react'
import "./App.css"
import Hero from './component/Hero'
import Order from './component/Order'
import Footer from './component/Footer'
import Dashboard from './pages/Dashboard'
import { Route, Routes } from 'react-router-dom'
import LoginPage from './pages/LoginPage'
import InstaMart from './pages/InstaMart'
import Menu from './pages/Menu'
import ItemDetails from './pages/ItemDetails'
import CartItem from './component/Cart'
import { CartProvider } from "./context/CartContext";
import CreateAccount from './pages/CreateAccount'
import GroceryPage from './pages/GroceryPage'


const App = () => {
  const [showLogin, setShowLogin] = useState(false);
  const [isLoggedIn,setIsLoggedIn] = useState(false);
  const [cart, setCart]=useState([]);

  return (
    <>
    
    {/* <InstaMart/> */}
      <Routes>
        <Route 
          path='/' 
          element={
            <>
              <Hero 
              openLogin={() => setShowLogin(true)}
              isLoggedIn={isLoggedIn}
              setIsLoggedIn={setIsLoggedIn}
               />
              <Order />
              <Footer />
            </>
          } 
        />
        <Route path='/login' element={<LoginPage openLogin={()=>setShowLogin(true)}/>}/>
        <Route path='/createAccount' element={<CreateAccount openLogin={()=> setShowLogin(true)}/>}/>
        <Route path='/dashboard' element={<Dashboard  cart={cart} setCart={setCart}/>} />
        <Route path='/dashboard/:title' element={<Menu  cart={cart} setCart={setCart} />}/>
        <Route path='/dashboard/:title/:name' element={<ItemDetails cart={cart} setCart={setCart}/>}/>
        <Route path='/cart' element={<CartItem cart={cart} setCart={setCart}/>}/>
        <Route path='/order/:title' element={<Menu/>}/>
        <Route path="/signup" element={<CreateAccount />} />
        <Route path='/grocery/:category' element={<GroceryPage/>}/>


      </Routes>

    
      {showLogin && (
        <LoginPage 
        closeLogin={() => setShowLogin(false)}
        setIsLoggedIn={setIsLoggedIn} />
      )}
      

    </>
  )
}

export default App