import React, { useState } from 'react'
import './Home.css'
import Header from '../../components/Header.jsx/Header'
import ExploreMenu from '../../components/ExploreMenu.jsx/ExploreMenu'
import FoodDisplay from '../../components/FoodDisplay.jsx/FoodDisplay'
import AppDownload from '../../components/AppDownload/AppDownload'
 
const Home = () => {
    const [category,setCategory]=useState("All")
  return (
    <div>
      <Header></Header>
      <ExploreMenu c={category} setC={setCategory}></ExploreMenu>
      {console.log(category)}
      <FoodDisplay c={category} />
      {console.log(category)}
      <AppDownload></AppDownload>
      
    </div>
  )
}

export default Home
