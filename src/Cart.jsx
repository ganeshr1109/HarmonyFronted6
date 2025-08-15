import React, { useEffect, useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AiOutlineMinus, AiOutlinePlus, AiOutlineShopping } from 'react-icons/ai';
import { FiTrash2 } from 'react-icons/fi';
import toast from 'react-hot-toast';
import './css/Cart.css';
import Footer from './Footer';
import { useStateContext } from './context/StateContext.jsx'; // <-- using global context

const Cart = () => {
  const navigate = useNavigate();

  // USE GLOBAL CONTEXT (keeps Header and Cart in sync)
  const {
    cartItems = [],
    totalPrice = 0,
    totalQuantity = 0,
    toggleCartItemQuantity,
    onRemove
  } = useStateContext();

  const TAX_RATE = 0.05;

  // Currency formatter for INR
  const formatCurrency = (val) =>
    val.toLocaleString('en-IN', { style: 'currency', currency: 'INR' });

  // Read user and token safely
  const user = useMemo(() => {
    try {
      const storedUser = localStorage.getItem('user');
      return storedUser ? JSON.parse(storedUser) : null;
    } catch {
      return null;
    }
  }, []);

  const token = useMemo(() => localStorage.getItem('token'), []);

  // totalPrice and totalQuantity come from context.
  // Keep your variable names so the rest of the code stays identical:
  const safeTotalPrice = Number(totalPrice) || 0;
  const tax = safeTotalPrice * TAX_RATE;
  const grandTotal = safeTotalPrice + tax;

  // (No local fetch/useEffect required here because StateContext already loads the cart for logged-in users.)
  // If your StateContext does NOT fetch the cart on login, tell me and I'll add a fetchCart() there.

  // Checkout
  const shippingAddress = user?.address
    ? `${user.address}, ${user.city}, ${user.state} - ${user.pincode},${user.contact_number}`
    : 'No address provided';

  const handleCheckout = () => {
    if (token) {
      navigate('/order-confirmation', {
        state: {
          user,
          shippingAddress,
          cartItems,
          total: grandTotal,
          tax,
          originalTotal: safeTotalPrice,
        },
      });
    } else {
      toast('Please login to proceed');
      navigate('/login');
    }
  };

  return (
    <>
      <div className="cart-page">
        <div className="cart-grid">
          {/* LEFT — SHOPPING CART */}
          <section className="shopping-box">
            <h2 className="box-title">Shopping Cart</h2>
            <p className="box-sub">
              You currently have <strong>{totalQuantity}</strong> item(s) in your cart.
            </p>

            {cartItems.length < 1 ? (
              <div className="empty-cart">
                <AiOutlineShopping size={158} />
                <h3>Your shopping bag is empty 😢</h3>
                <Link to="/">
                  <button type="button" className="btn brown-btn">
                    Continue Shopping
                  </button>
                </Link>
              </div>
            ) : (
              <>
                <div className="item-list">
                  {cartItems.map((item) => {
                    // support both shapes: server returns product_id or id, image fields may vary
                    const id = item.product_id || item.id;
                    const title = item.product_name || item.title;
                    const img = item.image_url || item.image;
                    const qty = Number(item.quantity) || 0;
                    const price = parseFloat(String(item.price).replace(/,/g, '')) || 0;

                    return (
                      <article className="item-row" key={id}>
                        <img src={img} alt={title} className="item-img" />
                        <div className="item-info">
                          <h5 className="item-title">{title}</h5>
                          <div className="item-controls">
                            <div className="quantity-control">
                              <button
                                onClick={() => {
                                  // use context toggle which expects 'inc' or 'dec'
                                  toggleCartItemQuantity(id, 'dec');
                                }}
                              >
                                <AiOutlineMinus />
                              </button>
                              <span>{qty}</span>
                              <button
                                onClick={() => {
                                  toggleCartItemQuantity(id, 'inc');
                                }}
                              >
                                <AiOutlinePlus />
                              </button>
                            </div>
                            <span className="item-price">
                              {formatCurrency(price)}
                            </span>
                            <button
                              className="remove-btn"
                              onClick={() => {
                                // call context onRemove with object that has an `id` property
                                // StateContext expects product.id when deleting from server,
                                // and product.id when removing from guest cart locally.
                                onRemove({ id });
                              }}
                            >
                              <FiTrash2 />
                            </button>
                          </div>
                        </div>
                      </article>
                    );
                  })}
                </div>

                <Link to="/">
                  <button className="btn brown-outline" type="button">
                    ← Continue Shopping
                  </button>
                </Link>
              </>
            )}
          </section>

          {/* RIGHT — ORDER SUMMARY */}
          <aside className="summary-box">
            <h2 className="box-title">Order summary</h2>
            <p className="summary-note">
              Shipping rates and times depend on the shipping speed and the
              weight/size of the items.
            </p>

            <ul className="summary-list">
              <li>
                <span>Total w/o Tax</span> <span>{formatCurrency(safeTotalPrice)}</span>
              </li>
              <li>
                <span>Product Tax</span> <span>{formatCurrency(tax)}</span>
              </li>
              <li className="grand">
                <span>Grand Total</span> <span>{formatCurrency(grandTotal)}</span>
              </li>
            </ul>

            <button className="btn brown-btn summary" onClick={handleCheckout}>
              Order Now
            </button>
          </aside>
        </div>
      </div>

      {/* Footer */}
      <div className="footer-full-wrapper" style={{ marginTop: '110px' }}>
        <Footer />
      </div>
    </>
  );
};

export default Cart;
