import React from 'react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddToCartButton = ({ onAdd, product, qty }) => {
  const handleClick = () => {
    if (onAdd && product && qty) {
      onAdd(product, qty);

      toast.success('✅ Item successfully added to cart', {
        position: 'top-right',
        autoClose: 1500,
        hideProgressBar: true,
        closeOnClick: true,
        pauseOnHover: false,
        draggable: false,
        theme: 'colored',
      });
    } else {
      console.warn("onAdd, product, or qty is missing");
    }
  };

  return (
    <>
      <button className="add-to-cart" onClick={handleClick}>
        Add to Cart
      </button>

      {/* Toast messages appear only in top-right corner */}
      <ToastContainer limit={1} />
    </>
  );
};

export default AddToCartButton;
