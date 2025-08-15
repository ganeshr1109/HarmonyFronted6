import React from "react";
import "../css/MyOrders.css";

const MyOrders = () => {
  return (
    <div className="my-orders-container">
      <h2 className="my-orders-title">My Orders</h2>

      <div className="orders-grid">
        <div className="order-card">
          <h3 className="order-id">Order #ORD0000001</h3>
          <p><strong>Date:</strong> 6 August 2025</p>
          <p><strong>Items:</strong>4KVA NORMAL</p>
          <p><strong>Total Amount:</strong> ₹5,248.95</p>
          <p>
            <strong>Status:</strong> <span className="status-badge">PLACED</span>
          </p>
          <div className="order-buttons">
            <button className="btn red">View</button>
            <button className="btn red">Track</button>
          </div>
        </div>

        <div className="order-card">
          <h3 className="order-id">Order #ORD0000002</h3>
          <p><strong>Date:</strong> 6 August 2025</p>
          <p><strong>Items:</strong>6 SOCKET EXTENSION BOX</p>
          <p><strong>Total Amount:</strong> ₹700</p>
          <p>
            <strong>Status:</strong> <span className="status-badge">PLACED</span>
          </p>
          <div className="order-buttons">
            <button className="btn red">View</button>
            <button className="btn red">Track</button>
          </div>
        </div>

        <div className="order-card">
          <h3 className="order-id">Order #ORD0000003</h3>
          <p><strong>Date:</strong> 6 August 2025</p>
          <p><strong>Items:</strong> ELECTRONIC VOLTAGE STABILIZER</p>
          <p><strong>Total Amount:</strong> ₹3199</p>
          <p>
            <strong>Status:</strong> <span className="status-badge">PLACED</span>
          </p>
          <div className="order-buttons">
            <button className="btn red">View</button>
            <button className="btn red">Track</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyOrders;
