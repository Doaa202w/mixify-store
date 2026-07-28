import React, { useContext } from 'react'
import { CartContext } from '../../components/context/CartContext'
import { FaTrashAlt } from 'react-icons/fa'
import './cart.css'
import PageTransetion from '../../components/PageTransetion'

function Cart() {
    const {cartItems , increaseQuantity , decreasQuantity ,removeFromCart} = useContext(CartContext)
    const total = cartItems.reduce((acc , item) => {
        const price = Number(item.price) || 0;
        const quantity = Number(item.quantity) || 0;
        return acc + (price * quantity);
    },0);
  return (
   <PageTransetion>
     <div className='checkout'>
        <div className="ordersummary">
            <h1>Order Summary</h1>
            <div className="items">
                {cartItems.length === 0 ? (
                    <p>Your Cart is empty.</p>
                ) : (
                    cartItems.map((item, index) =>(
                        <div className="item_cart" key={index}>
                           <div className="image_name">
                            <div className="img_item">
                                <img src={item.images[0]} alt="" />
                            </div>
                            <div className="content">
                                <h4>{item.title}</h4>
                                <p className='price_item'>${item.price}</p>
                                <div className="quantity_control">
                                    <button onClick={() => decreasQuantity(item.id)}>-</button>
                                    <span className='quantity'>{item.quantity}</span>
                                    <button onClick={() => increaseQuantity(item.id)}>+</button>

                                </div>
                              
                            </div>
                              <button onClick={() => removeFromCart(item.id)} className='delete_item'><FaTrashAlt /> </button>
                           </div>
                        </div>
                    ))
                )}

            </div>

            <div className="bottom_summary">
                <div className="shop_table">
                  <p>Totle:</p>
                  <span className='total_checkout'>${total.toFixed(2)}</span>
                </div>
                <div className="button_div">
                    <button type='submit'>Place Order</button>
                </div>
            </div>
        </div>

    </div>
   </PageTransetion>
  )
}

export default Cart