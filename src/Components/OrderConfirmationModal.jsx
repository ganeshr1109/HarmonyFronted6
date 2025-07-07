import React from 'react';
import '../OrderConfirmationModal.css';

const OrderConfirmationModal = ({
  show,
  onClose,
  onConfirm,
  user,
  shippingAddress,
  cartItems,
  total,
  discount = 0,
  originalTotal = 0
}) => {
  if (!show) return null;

  return (
    <div className="meesho-modal-overlay">
      <div className="meesho-modal">
        <button className="meesho-close-btn" onClick={onClose}>×</button>
        <div className="meesho-modal-grid">
          
          {/* LEFT SECTION */}
          <div className="left-section">
            <h3 className="section-title">Product Details</h3>
            {cartItems.map((item, idx) => (
              <div className="product-card" key={idx}>
                <div className="delivery-estimate">Estimated Delivery by Sunday, 13th Jul</div>
                <div className="product-info">
                  <img src={item.image} alt={item.name} />
                  <div className="details">
                    <span className="mall-badge">Ma⭑ll</span>
                    <h4>{item.name}</h4>
                    <p>
                      ₹{Number(item.price).toFixed(0)}{' '}
                      <span className="strike">₹{originalTotal}</span>{' '}
                      <span className="off">12% Off</span>
                    </p>
                    <p>Size: {item.size || 'Free Size'} | Qty: {item.quantity}</p>
                    <p className="seller">Sold by: {item.seller || 'PAVAN E-MARKETING'}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* DELIVERY ADDRESS SECTION */}
            <h3 className="section-title">Delivery Address</h3>
            <div className="address-card">
              <strong>{user.name}</strong>
              <p>{shippingAddress}</p>
              <p>{user.contact}</p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="right-section">
            <h3 className="section-title">Price Details ({cartItems.length} Item{cartItems.length > 1 ? 's' : ''})</h3>

            <div className="price-row">
              <span>Total Product Price</span>
              <span>₹{originalTotal}</span>
            </div>

            <div className="price-row green">
              <span>Total Discounts</span>
              <span>- ₹{discount}</span>
            </div>

            <hr className="price-divider" />

            <div className="price-row bold">
              <span>Order Total</span>
              <span>₹{total}</span>
            </div>

            <div className="success-box">
              ✅ Yay! Your total discount is ₹{discount}
            </div>

            <p className="info-text">
              Clicking on 'Continue' will not deduct any money
            </p>

            <button className="continue-btn" onClick={onConfirm}>
              Continue
            </button>

           
          </div>

        </div>
      </div>
    </div>
  );
};

export default OrderConfirmationModal;
