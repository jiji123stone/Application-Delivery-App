import { createContext, useState } from "react";

export const StoreContext =createContext(null)

import React from 'react'
import { food_list } from "../assets/assets";

const StoreContextProvider = ( props ) =>
  {
    const [cartItem,setCartItem]=useState({});


    const addToCart=(itemId)=>{
        if(/*!cartItem[itemId]  */ cartItem[itemId] === undefined || cartItem[itemId] === null || cartItem[itemId] === 0){
           
          
            setCartItem((p)=>( {...p,   [itemId]:1})  )  /// cartItem[itemId] = 1;
             
        }
        else{
            setCartItem((p)=>({...p,    [itemId]:p[itemId]+1})   ) ///cartItem[itemId]++   el partie hethi p[itemId] traje3 VALEUR car CartItem(ehssbou Dictionnalre) {clé:valeur} avec clé=itemId;
        }
    }
    
    const removeCart=(item)=>{
        setCartItem((p)=>({...p,[item]:p[item]-1}))
    }


    const getTotalcartAmount=()=>{
      let totalAmount=0;
      for(const item in cartItem){
        if(cartItem[item]>0){
        let itemInfo=food_list.find((product)=>product._id===item)
         
        if (itemInfo) { // Vérifiez si itemInfo existe
          totalAmount += itemInfo.price * cartItem[item]; // Accédez directement à itemInfo.price
        }
        }
      }
      return totalAmount
    }



    const contextvalue={food_list, cartItem , setCartItem , addToCart, removeCart ,getTotalcartAmount};
  return (
    <div>
      <StoreContext.Provider value={contextvalue}>
       {props.children}
      </StoreContext.Provider>
    </div>
  )
}

export default StoreContextProvider
