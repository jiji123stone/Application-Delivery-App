import React, { useContext } from 'react'
import './FoodDisplay.css'
import   { StoreContext } from '../../Context/StoreContext'
import FoodItem from '../FoodItem/FoodItem';


const FoodDisplay = ({c}) => {
    const { food_list } = useContext(StoreContext);
  return (
    <div className='food-display' id='food-display'>
        <h2>Top dishes near you !</h2>
       {/* <div className='food-display-list'>
            {food_list.map((item,index)=>{
              if(c==="All"  || c===item.category){
                return <FoodItem key={index} id={item._id} name={item.name} price={item.price} description={item.description} image={item.image}></FoodItem>
              }

              
            })}

        </div> */}



<div className='food-display-list'>
  {(     () => {
    const elements = [];
    for (let index = 0; index < food_list.length; index++) {
      const item = food_list[index];
      if (c === "All" || c === item.category) {
        elements.push(
          <FoodItem 
            key={index} 
            id={item._id} 
            name={item.name} 
            price={item.price} 
            description={item.description} 
            image={item.image}
          />
        );
      }
    }
    return elements;
  }) ()}
</div>













        {console.log(c)}
    </div>
  )
}

export default FoodDisplay
