import React, { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AiOutlineMinus,
  AiOutlinePlus,
  AiOutlineLeft,
  AiOutlineShopping,
} from 'react-icons/ai';
import { FiTrash2 } from 'react-icons/fi'; // clean trash icon
import toast from 'react-hot-toast';
import { useStateContext } from './context/StateContext';
import OrderConfirmationModal from './Components/OrderConfirmationModal';
import './Cart.css';              // ⬅️  NEW STYLE SHEET
import Footer from './Footer';

const Cart = () => {
  const cartRef = useRef();
  const navigate = useNavigate();
  const {
    totalPrice,
    totalQuantity,
    cartItems,
    setShowCart,
    toggleCartItemQuantity,
    onRemove,
  } = useStateContext();

  const [showModal, setShowModal] = useState(false);

  /* ---------- helpers ---------- */
  const TAX_RATE = 0.05;                                // 5 % demo tax
  const tax = (totalPrice * TAX_RATE).toFixed(2);
  const grandTotal = (Number(totalPrice) + Number(tax)).toFixed(2);

  const handleCheckOut = () => {
    const token = localStorage.getItem('token');
    if (token) setShowModal(true);
    else {
      toast.success('Redirecting to Login...');
      setShowCart(false);
      navigate('/login');
    }
  };

  const handleConfirmOrder = () => {
    setShowModal(false);
    toast.success('Order Placed!');
    // TODO: place‑order API call
  };

  const user =
    JSON.parse(localStorage.getItem('user')) ?? {
      name: 'Guest',
      email: 'guest@example.com',
    };

  /* ---------- UI ---------- */
  return (
    <>
      <div className="cart-page" ref={cartRef}>
        <div className="cart-grid">
          {/* ---------------- LEFT : SHOPPING CART ---------------- */}
          <section className="shopping-box">
            <h2 className="box-title">Shopping Cart</h2>
            <p className="box-sub">
              You currently have <strong>{totalQuantity}</strong> item(s) in
              your cart.
            </p>

            {cartItems.length < 1 ? (
              <div className="empty-cart">
                <AiOutlineShopping size={158} />
                <h3>Your shopping bag is empty 😢</h3>
                <Link to="/">
                  <button
                    type="button"
                    onClick={() => setShowCart(false)}
                    className="btn brown-btn"
                  >
                    Continue Shopping
                  </button>
                </Link>
              </div>
            ) : (
              <>
                <div className="item-list">
                  {cartItems.map((item) => (
                    <article className="item-row" key={item.id}>
                      <img
                        src={item.image}
                        alt={item.title}
                        className="item-img"
                      />

                      <div className="item-info">
                        <h5 className="item-title">{item.title}</h5>
                        <div className="item-controls">
                          <div className="quantity-control">
                            
                            <button
                              onClick={() =>
                                toggleCartItemQuantity(item.id, 'dec')
                              }
                              aria-label="decrease"
                            >
                              <AiOutlineMinus />
                            </button>
                            <span>{item.quantity}</span>
                            <button
                              onClick={() =>
                                toggleCartItemQuantity(item.id, 'inc')
                              }
                              aria-label="increase"
                            >
                              <AiOutlinePlus />
                            </button>
                          </div>
                          <span className="item-price">₹{item.price}</span>
                          <button
                            className="remove-btn"
                            onClick={() => onRemove(item)}
                            aria-label="remove"
                          >
                            <FiTrash2 />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>

               

                <Link to="/" onClick={() => setShowCart(false)}>
                  <button className="btn brown-outline" type="button">
                    ← Continue Shopping
                  </button>
                </Link>
              </>
            )}
          </section>

          {/* ---------------- RIGHT : ORDER SUMMARY ---------------- */}
          <aside className="summary-box">
            <h2 className="box-title">Order summary</h2>
            <p className="summary-note">
              Shipping rates and times depend on the shipping speed and the
              weight/size of the items.
            </p>

            <ul className="summary-list">
              <li>
                <span>Total w/o Tax</span> <span>₹{totalPrice.toFixed(2)}</span>
              </li>
              <li>
                <span>Product Tax</span> <span>₹{tax}</span>
              </li>
              <li className="grand">
                <span>Grand Total</span> <span>₹{grandTotal}</span>
              </li>
            </ul>

            <button onClick={handleCheckOut} className="btn brown-btn summary">
              Order Now
            </button>
          </aside>
        </div>
      </div>

      {/* ---------- confirmation modal ---------- */}
      <OrderConfirmationModal
        show={showModal}
        onClose={() => setShowModal(false)}
        onConfirm={handleConfirmOrder}
        user={user}
        shippingAddress="IT Park, Maharashtra, Nagpur ‑ 440022."
        billingAddress="IT Park, Maharashtra, Nagpur ‑ 440022."
        paymentMethod="Razorpay"
        cartItems={cartItems}
        total={grandTotal}
      />
      
    
        <div className="footer-full-wrapper"style={{marginTop:'110px'}} >
          <Footer />
        </div>
    </>
  );
};

export default Cart;