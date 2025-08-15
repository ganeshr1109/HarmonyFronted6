import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../css/OrderSuccess.css";

const OrderSuccess = () => {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div className="fallback-container">
        <h2>⚠️ No Order Found</h2>
        <p>This page can only be accessed after a successful order.</p>
        <button onClick={() => navigate("/")} className="btn1 red">
          Go to Home
        </button>
      </div>
    );
  }

  const {
    user = {},
    shippingAddress = "",
    cartItems = [],
    discount = 0,
    paymentMethod = "UPI / Razorpay",
    orderId = "ORD" + String(Math.floor(Math.random() * 100000)).padStart(5, "0"),
    date = new Date().toLocaleDateString("en-IN"),
  } = state;

  const cleanNumber = (val) =>
    parseFloat(val?.toString()?.replace(/[^\d.]/g, "")) || 0;

  const subtotal = cartItems.reduce(
    (sum, item) => sum + cleanNumber(item.price) * cleanNumber(item.quantity),
    0
  );
  const TAX_RATE = 0.05;
  const totalAfterDiscount = subtotal - discount;
  const tax = totalAfterDiscount * TAX_RATE;
  const total = totalAfterDiscount + tax;

  const handlePrint = () => window.print();

  return (
    <div className="order-success-wrapper">
      <div className="order-card">
        {/* LEFT: User Info */}
        <div className="order-left1">
          <h2>Thank you for your purchase!</h2>
          <p>Your order will be processed within 24 hours during working days. You’ll receive an email once it’s shipped.</p>

          <div className="user-info">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Address:</strong> {shippingAddress}</p>
            <p><strong>Phone:</strong> {user.contact_number}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </div>

          <button onClick={() => navigate("/")} className="btn1 red mt-20">
            Continue Shopping
          </button>
        </div>

        {/* RIGHT: Summary */}
        <div className="order-right1">
          <h3>Order Summary</h3>
          <p><strong>Date:</strong> {date}</p>
          <p><strong>Order id:</strong> {orderId}</p>
          <p><strong>Payment:</strong> {paymentMethod}</p>

          <div className="summary-list">
            {cartItems.map((item, index) => (
              <div className="summary-item" key={index}>
                <img src={item.image_url} alt={item.title} />
                <div className="item-details">
                  <p className="item-title">{item.title}</p>
                  <p>Qty: {item.quantity}</p>
                  <p>Price: ₹{cleanNumber(item.price)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="totals">
            <p><span>Subtotal:</span><span>₹{subtotal.toFixed(2)}</span></p>
            <p><span>Shipping:</span><span>₹0</span></p>
            <p><span>Product Tax:</span><span>₹{tax.toFixed(2)}</span></p>
            <hr />
            <p className="total-line"><strong>Order Total:</strong><strong>₹{total.toFixed(2)}</strong></p>
          </div>

          <button className="btn1 red mt-20" onClick={handlePrint}>
            Print PDF
          </button>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;
