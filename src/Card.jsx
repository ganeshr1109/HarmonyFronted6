  import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStateContext } from './context/StateContext';
import Swal from 'sweetalert2';


const Card = ({ product, source }) => {
  const { price } = product;
  const { qty, onAdd, setShowCart } = useStateContext();
  const navigate = useNavigate();

  if (!product) return null;

  const showToast = () => {
    Swal.fire({
      toast: true,
      position: 'top-end', // top-right corner
      icon: 'success',
      title: 'Item successfully added to cart',
      showConfirmButton: false,
      timer: 900,
      timerProgressBar: true,
      customClass: {
        popup: 'colored-toast'
      }
    });
  };

  const handleBuyNow = () => {
    onAdd(product, qty);
    setShowCart(true);
    showToast();
  };

  const handleAddToCart = () => {
    onAdd(product, qty);
    showToast();
  };

  const handleLearnMore = () => {
    navigate(`/description/${product.id}`);
  };

  return (
    <div className="col-sm-4" id={`product-${product.id}`}>
      <div className="product-shortcode style-1 card">
        <div className="title">
         <div className="product-label red">{product.label}</div>  
          <div className="simple-article size-1 color col-xs-b5">{product.brand}</div>
          <div className="h6 animate-to-green">{product.title}</div>
        </div>

        <div className="preview-wrapper">
          <div className="preview">
            <img src={product.image} alt={product.title} />
            {source === 'product' ? (
             <></>
            ) : (
              <div className="overlay">
                <button className="button size-2 style-2" onClick={handleLearnMore}>
                  <span className="button-wrapper">
                    <span className="icon">
                      <img src={product.image} alt="icon" />
                    </span>
                    <span className="text">Learn More</span>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
        <div style={{textAlign:'left',width:'100%' }}>
           {source === 'product' ? (
              <div className="buttons">
                <button className="add-to-cart" onClick={handleAddToCart}>Add to Cart</button>
                {/* <button className="buy-now" onClick={handleBuyNow}>Buy Now</button> */}
              </div>
            ) : (
              <></>
            )}
        <div className="price" style={{marginLeft:'7px'}}>
    <div
  className="simple-article size-4 dark"
  style={{
    marginTop: '12px',
    display: 'flex',
    gap: '10px',
    alignItems: 'center',
  }}
>
  {price
    .split(' ')
    .filter(Boolean)
    .map((p, index, arr) => {
      const cleanPrice = p.replace('₹', '').trim();
      const isSinglePrice = arr.length === 1;

      // Original price (with strike-through)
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
                backgroundColor: 'black', // red strike-through
                transform: 'translateY(-50%)',
              }}
            />
          </span>
        );
      } else {
        // Discounted price
        return (
          <span
            key={index}
            style={{
              color: !isSinglePrice ? '#ed2227' : 'black', // red if 2 prices, black if 1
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

        <div className="description">
          <div className="simple-article text size-2"style={{marginLeft:'7px'}}>{product.description1}</div>
        </div>
      </div>
      </div>

      {/* Inline CSS */}
      <style>{`
        .preview-wrapper {
          position: relative;
        }
        .preview {
          position: relative;
          overflow: hidden;
        }
        .buttons {
          display: flex;
          justify-content: center;
          gap: 59px;
          margin-top: 10px;
        }
        .overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-color: rgba(255, 255, 255, 0.7);
          display: flex;
          justify-content: center;
          align-items: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        .preview:hover .overlay {
          opacity: 1;
        }
        .swal2-popup.colored-toast {
          background-color:  #f02d34;
          color: white;
          font-weight: bold;
        }
          
      `}</style>
    </div>
  );
};

export default Card;
