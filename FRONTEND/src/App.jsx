import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import NavBar from './components/navBar/navbar'
import {Routes, Route} from 'react-router-dom'
import Home from './pages/Home/Home'
import Cart from './pages/Cart/Cart'
import PlaceOrder from './pages/PlaceOrder/PlaceOrder'
import Footer from './components/Foooter/Footer'
import LoginPopup from './components/LoginPopup/LoginPopup'
//import './App.css'

function App() {
  const [showlogin, setShowLogin] = useState(false)
 

  return (
    <>

      {showlogin?<LoginPopup v={setShowLogin}></LoginPopup> :<></>}
      <div className="app">
      <NavBar  k={setShowLogin}></NavBar>
       <Routes>
        
        <Route path='/' element={<Home></Home>}></Route>
        <Route path='/cart' element={<Cart></Cart>}></Route>
        <Route path='/order' element={<PlaceOrder></PlaceOrder>}></Route>
       </Routes>
      </div>
      <Footer></Footer>
    </>
  )
}

export default App
