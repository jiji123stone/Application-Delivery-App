import React, { useContext } from 'react'
import { StoreContext } from '../../Context/StoreContext'
import './Placeorder.css'

const PlaceOrder = () => {
  const{getTotalcartAmount}=useContext(StoreContext)
  return (
    <div>
      <form className='place-order'>
        <div className="place-order-left">
          <p className='title'>Delivery Information</p>
          <div className="multi-fields">
            <input type="text" placeholder='first name' />
            <input type="text" placeholder='last name' />
          </div>
          <input type="email" placeholder='email address' />
          <input type="text" placeholder='street'/>
          <div className="multi-fields">
            <input type="text" placeholder='city' />
            <input type="text" placeholder='state' />
          </div>
          <div className="multi-fields">
            <input type="text" placeholder='zip code' />
            <input type="text" placeholder='country' />
          </div>
          <input type="text" placeholder='phone' />
        </div>


        <div className="place-order-right">

        <div className="cart-total">
          <h2>Cart Totals</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>{getTotalcartAmount}</p>

            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery fee</p>
              <p>{2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>Total</b>
              <b>{getTotalcartAmount()+2}</b>
            </div>
          </div>
          <button onClick={()=>navigate("/order")}>PROCEED TO  Payment</button>
          </div>





        </div>

      </form>
    </div>
  )
}

export default PlaceOrder
