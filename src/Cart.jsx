import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AiOutlineMinus, AiOutlinePlus, AiOutlineLeft, AiOutlineShopping } from 'react-icons/ai';
import { TiDeleteOutline } from 'react-icons/ti';
import toast from 'react-hot-toast';
import { useStateContext } from './context/StateContext';
import OrderConfirmationModal from './Components/OrderConfirmationModal';

const Cart = () => {
  const cartRef = useRef();
  const navigate = useNavigate();
  const {
    totalPrice,
    totalQuantity,
    cartItems,
    setShowCart,
    toggleCartItemQuantity,
    onRemove
  } = useStateContext();

  const [showModal, setShowModal] = useState(false);

  const handleCheckOut = () => {
    const token = localStorage.getItem('token'); // or 'user'
    if (token) {
      setShowModal(true);
    } else {
      toast.success('Redirecting to Login...');
      setShowCart(false);
      navigate('/login');
    }
  };

  const handleConfirmOrder = () => {
    setShowModal(false);
    toast.success('Order Placed!');
    // TODO: Place order API call here
  };

  const user = JSON.parse(localStorage.getItem('user')) || { name: 'Guest', email: 'guest@example.com' };

  return (
    <>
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
                  <button type='button' className='btn' onClick={handleCheckOut}>
                    PAY NOW
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ✅ Order Confirmation Modal */}
      <OrderConfirmationModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmOrder}
        user={user}
        shippingAddress="IT Park, Maharashtra, Nagpur - 440022."
        billingAddress="IT Park, Maharashtra, Nagpur - 440022."
        paymentMethod="Razorpay"
        cartItems={cartItems}
        total={totalPrice}
      />
    </>
  );
};

export default Cart;
