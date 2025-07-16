import React from 'react';
import { useNavigate } from 'react-router-dom';

const Card = ({ product }) => {
  if (!product || !product.price) return null;

  const navigate = useNavigate();

  const handleCardClick = () => {
    navigate(`/description/${product.id}`);
  };

  return (
    <div className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4" id={`product-${product.id}`}>
      <div
        className="product-shortcode style-1 card h-100 p-3"
        onClick={handleCardClick}
        style={{
          cursor: 'pointer',
          transition: 'box-shadow 0.3s ease',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.boxShadow = '0 4px 15px rgba(0,0,0,0.2)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.boxShadow = 'none';
        }}
      >
        {/* 🔹 Label */}
        {product.label && (
          <div className="product-label red mb-2">{product.label}</div>
        )}

        {/* 🔹 Image */}
        <div className="preview-wrapper">
          <div className="preview">
            <img
              src={product.image}
              alt={product.title}
              style={{
                width: '100%',
                height: '240px',
                objectFit: 'contain',
              }}
            />
          </div>
        </div>

        {/* 🔹 Title */}
        <div className="title mt-2">
          <div className="h6 animate-to-green">{product.title}</div>
        </div>

        {/* 🔹 Price */}
        <div className="price mt-3">
          <div className="simple-article size-4 dark d-flex gap-2 align-items-center">
            {product.price
              .split(' ')
              .filter(Boolean)
              .map((p, index, arr) => {
                const cleanPrice = p.replace('₹', '').trim();
                const isSinglePrice = arr.length === 1;

                if (index === 1) {
                  return (
                    <span
                      key={index}
                      style={{
                        position: 'relative',
                        fontSize: '16px',
                        color: 'black',
                        display: 'inline-block',
                        fontWeight: 'normal',
                        padding: '0 6px',
                      }}
                    >
                      ₹{cleanPrice}
                      <span
                        style={{
                          position: 'absolute',
                          top: '50%',
                          left: '-4px',
                          width: 'calc(100% + 8px)',
                          height: '1px',
                          backgroundColor: 'black',
                          transform: 'translateY(-50%)',
                        }}
                      />
                    </span>
                  );
                } else {
                  return (
                    <span
                      key={index}
                      style={{
                        color: !isSinglePrice ? '#ed2227' : 'black',
                        fontWeight: 'normal',
                        fontSize: '16px',
                      }}
                    >
                      ₹{cleanPrice}
                    </span>
                  );
                }
              })}
          </div>
        </div>

        {/* 🔹 Description */}
        <div className="description mt-2">
          <div className="simple-article text size-2">{product.description1}</div>
        </div>
      </div>
    </div>
  );
};

export default Card;
