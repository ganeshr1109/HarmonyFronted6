import React, { useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom'; // ✅ useNavigate imported
import { AiOutlineMinus, AiOutlinePlus, AiOutlineLeft, AiOutlineShopping } from 'react-icons/ai';
import { TiDeleteOutline } from 'react-icons/ti';
import toast from 'react-hot-toast';
import { useStateContext } from './context/StateContext';

const Cart = () => {
  const cartRef = useRef();
  const navigate = useNavigate(); // ✅ navigate initialized
  const { totalPrice, totalQuantity, cartItems, setShowCart, toggleCartItemQuantity, onRemove } = useStateContext();

    const handelCheckOut = () => {
    toast.success('Redirecting to Login...');
    setShowCart(false);
    navigate('/login');
  };

  return (
    <div className='cart-wrapper' ref={cartRef}>
      <div className='cart-container'>
        <button type='button' className='cart-heading' onClick={() => setShowCart(false)}>
          <AiOutlineLeft />
          <span className='heading'>your cart</span>
          <span className='cart-num-items'>({totalQuantity} items)</span>
        </button>

        {cartItems.length < 1 ? (
          <div className='empty-cart'>
            <AiOutlineShopping size={158} />
            <h3>Your Shopping bag is empty 😢</h3>
            <Link to='/'>
              <button type='button' onClick={() => setShowCart(false)} className='btn'>
                Continue Shopping
              </button>
            </Link>
          </div>
        ) : (
          <>
            <div className='product-container'>
              {cartItems.map((item) => (
                <div className='product' key={item.id}>
                  <img src={item.image} className='cart-product-image' alt={item.name} />
                  <div className='item-desc'>
                    <div className='flex top'>
                      <h5>{item.name}</h5>
                      <h4>₹{item.price}</h4>
                    </div>
                    <div className='flex bottom'>
                      <div>
                        <p className='quantity-desc'>
                          <span className='minus' onClick={() => toggleCartItemQuantity(item.id, 'dec')}>
                            <AiOutlineMinus />
                          </span>
                          <span className='num'>{item.quantity}</span>
                          <span className='plus' onClick={() => toggleCartItemQuantity(item.id, 'inc')}>
                            <AiOutlinePlus />
                          </span>
                        </p>
                      </div>
                      <button type='button' className='remove-item' onClick={() => onRemove(item)}>
                        <TiDeleteOutline />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className='cart-bottom'>
              <div className='total'>
                <h3>Subtotal:</h3>
                <h3>₹{totalPrice}</h3>
              </div>
              <div className='btn-container buttons'>
                <button type='button' className='btn' onClick={handelCheckOut}>
                  PAY NOW
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Cart;
