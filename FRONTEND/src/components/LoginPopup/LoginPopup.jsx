import React, { useState } from 'react'
import './LoginPopup.css'
import { assets } from '../../assets/assets'

const LoginPopup = ({v}) => {
  const[currState,setCurrState]=useState("Sign Up")
  const[name,setName]=useState("")
  const[email,setEmail]=useState("")
  const[password,setPassword]=useState("")

  const handleSubmit = async (e) => {
    e.preventDefault()

    const action = currState === "Sign Up" ? "signup" : "login"

    const res = await fetch("http://localhost:7850/auth.php", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ action, name, email, password })
    })

    const data = await res.json()
    alert(data.message)
  }

  return (
    <div className='login-popup'>  
       <form onSubmit={handleSubmit} className="login-popup-container">
        <div className="login-popup-title">
            <h2>{currState}</h2>
            <img src={assets.cross_icon} alt="" onClick={()=>v(false)} />
        </div>
        <div className="login-popup-inputs">
            {currState==="Login"? null :
            <input type="text" placeholder='your name...' value={name} onChange={(e)=>setName(e.target.value)} required/>}
            <input type="email" placeholder='your email' value={email} onChange={(e)=>setEmail(e.target.value)} required/>
            <input type="password" placeholder='ur password' value={password} onChange={(e)=>setPassword(e.target.value)} required/>
        </div>
        <button type="submit">{currState==="Sign Up"?"Create Account" : "Login"}</button>

        <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>Accept all conditions</p>
        </div>
        {currState==="Login" ?
        <p>Create a new account ? <span onClick={()=>setCurrState("Sign Up")}>Click here</span></p>:
        <p>Already have an account ? <span onClick={()=>setCurrState("Login")}>Login here</span> </p>}
       </form>
    </div>
  )
}

export default LoginPopup
