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
  originalTotal = 0,
}) => {
  if (!show) return null;

  // helper to clean price
  const extractPrice = (priceStr) => {
    if (!priceStr) return 0;
    const priceMatch = priceStr.toString().match(/₹?(\d+)/);
    return priceMatch ? Number(priceMatch[1]) : 0;
  };

  return (
    <div className="meesho-modal-overlay">
      <div className="meesho-modal">
        <button className="meesho-close-btn" onClick={onClose}>
          ×
        </button>

        <div className="meesho-modal-grid">
          {/* LEFT SECTION */}
          <div className="left-section">
            <h3 className="section-title">Product Details</h3>
            {cartItems.map((item, idx) => (
              <div className="product-card" key={idx}>
                <div className="product-info">
                  <img src={item.image} alt={item.title} />
                  <div className="details">
                    <h4>{item.title}</h4>
                    <p>
                      ₹{extractPrice(item.price)}{' '}
                      {item.originalPrice && (
                        <span className="strike">
                          ₹{extractPrice(item.originalPrice)}
                        </span>
                      )}
                    </p>
                    <p>Size: Qty: {item.quantity}</p>
                  </div>
                </div>
              </div>
            ))}

            {/* DELIVERY ADDRESS SECTION */}
            <h3 className="section-title">Delivery Address</h3>
            <div className="address-card">
              <strong>{user.name}</strong>
              <p>{shippingAddress}</p>
              <p>{user.contact ?? 'No contact info'}</p>
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="right-section">
            <h3 className="section-title">
              Price Details ({cartItems.length}{' '}
              {cartItems.length > 1 ? 'Items' : 'Item'})
            </h3>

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
