import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Footer from '../Footer';
import '../css/OrderConfirmationModal.css';

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const OrderConfirmationModal = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const {
    cartItems: initialCartItems = [],
    shippingAddress = '',
    user = {},
    discount = 0,
  } = location.state || {};

  const [cartItems, setCartItems] = useState(initialCartItems);
  const { contact_number = 'No contact info' } = user;

  // Helper to clean price format
  const cleanNumber = (value) => {
    return parseFloat(String(value).replace(/,/g, '')) || 0;
  };

  // Calculate totals
  const calculateTotal = () =>
    cartItems.reduce((sum, item) => {
      const price = cleanNumber(item.price);
      const quantity = Number(item.quantity) || 0;
      return sum + price * quantity;
    }, 0);

  const originalTotal = calculateTotal();
  const validDiscount = cleanNumber(discount);
  const total = originalTotal - validDiscount;
  const TAX_RATE = 0.05;
  const tax = total * TAX_RATE;
  const grandTotal = total + tax;

  // Remove item from cart
  const handleRemoveItem = (productId) => {
    const updatedCart = cartItems.filter((item) => item.product_id !== productId);
    setCartItems(updatedCart);
  };

  // Razorpay payment
  const handlePayment = async () => {
    const res = await loadRazorpayScript();
    if (!res) {
      alert('Razorpay SDK failed to load.');
      return;
    }

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          amount: grandTotal,
          user_id: user?.id,
          shipping_address: shippingAddress,
          cartItems: cartItems.map(item => ({
            product_id: item.product_id,
            quantity: item.quantity,
            price: cleanNumber(item.price),
          })),
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to create Razorpay order');
      }

      const { razorpayOrder } = await response.json();

      const options = {
        key: import.meta.env.VITE_RAZORPAY_KEY_ID,
        amount: razorpayOrder.amount,
        currency: razorpayOrder.currency,
        name: 'Harmony',
        description: 'Grand Total Payment with Tax',
        order_id: razorpayOrder.id,
        prefill: {
          name: user.fullname || user.name || '',
          email: user.email || '',
          contact: contact_number || '',
        },
        handler: async function (response) {
          try {
            const verifyRes = await fetch(`${import.meta.env.VITE_API_URL}/api/payment/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_order_id: response.razorpay_order_id,
                razorpay_signature: response.razorpay_signature,
              }),
            });

            const data = await verifyRes.json();
            if (verifyRes.ok) {
              navigate('/order-success', {
                state: {
                  user: {
                    name: user.fullname || user.name,
                    email: user.email,
                    contact_number: contact_number,
                  },
                  shippingAddress,
                  cartItems,
                  discount: validDiscount,
                  paymentMethod: 'Razorpay',
                  orderId: razorpayOrder.id,
                  date: new Date().toLocaleDateString('en-GB'),
                },
              });
            } else {
              alert(`⚠️ Payment verification failed: ${data.error}`);
            }
          } catch (error) {
            console.error('Failed to verify payment:', error);
            alert('❌ Error verifying payment');
          }
        },
        theme: { color: '#3399cc' },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
    } catch (error) {
      console.error('Payment error:', error);
      alert('Something went wrong during payment.');
    }
  };

  return (
    <>
      <div className="order-modal">
        <div className="order-container">
          {/* Left Section */}
          <div className="order-left">
            <h2>Product Details</h2>
            {cartItems.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cartItems.map((item) => (
                <div className="product-card" key={item.product_id}>
                  <button
                    className="remove-btn1"
                    onClick={() => handleRemoveItem(item.product_id)}
                    style={{ fontSize: '11px' }}
                  >
                    REMOVE
                  </button>
                  <img src={item.image_url} alt={item.product_name} />
                  <div className="product-info">
                    <p><strong>{item.product_name}</strong></p>
                    <p>₹{cleanNumber(item.price).toLocaleString()}</p>
                    <p>Qty: {item.quantity}</p>
                  </div>
                </div>
              ))
            )}
            <h3>Delivery Address</h3>
            <div className="address-box">
              <p>{shippingAddress}</p>
            </div>
          </div>

          {/* Right Section */}
          <div className="order-right">
            <h2>Price Details ({cartItems.length} Item{cartItems.length !== 1 ? 's' : ''})</h2>
            <div className="price-row">
              <span>Total Product Price</span>
              <span>₹{originalTotal.toLocaleString()}</span>
            </div>
            <div className="price-row green">
              <span>Total Discounts</span>
              <span>- ₹{validDiscount.toLocaleString()}</span>
            </div>
            <div className="price-row">
              <span>Order Total (after discount)</span>
              <span>₹{total.toLocaleString()}</span>
            </div>
            <div className="price-row">
              <span>Product Tax</span>
              <span>₹{tax.toFixed(2)}</span>
            </div>
            <div className="price-total grand">
              <strong>Grand Total</strong>
              <strong>₹{grandTotal.toFixed(2)}</strong>
            </div>

            <p className="note">Clicking on 'Order Now' will launch Razorpay</p>
            {/*<button className="continue-btn" onClick={handlePayment}>*/}
            <button className="continue-btn" >
              Order Now
            </button>
          </div>
        </div>
      </div>

      <div className="footer-full-wrapper">
        <Footer />
      </div>
    </>
  );
};

export default OrderConfirmationModal;
