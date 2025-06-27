import React, { useState, useEffect } from 'react';
import Card from '../Card';
import axios from 'axios'; // make sure axios is installed

const itemsPerPage = 6;

const Product = ({ source = 'product' }) => {
  const [productData, setProductData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(productData.length / itemsPerPage);

  // ✅ Fetch product data from backend
  useEffect(() => {
    const fetchProducts = async () => {
      try {
       const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`);

        setProductData(res.data);
      } catch (error) {
        console.error('❌ Error fetching products:', error);
      }
    };

    fetchProducts();
  }, []);

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = productData.slice(startIndex, startIndex + itemsPerPage);

  const goToNextPage = () => {
    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) setCurrentPage(currentPage - 1);
  };

  return (
    <div style={{ marginTop: "-100px" }}>
      <div style={{ paddingTop: '135px' }} className="container py-5">
        <div className="row">
          {currentItems.map((product) => (
            <Card key={product.id} product={product} source={source} />
          ))}
        </div>

        <div className="empty-space col-xs-b35 col-sm-b0"></div>
<div className="row text-center">
  <div className="col-sm-3">
    <button
      onClick={() => {
        if (currentPage > 1) setCurrentPage(currentPage - 1);
      }}
      disabled={currentPage === 1}
      className="button size-1 style-5"
      style={{ backgroundColor: 'white', color: '#888888', padding:'1px 1px 1px 1px'}}
    >
      <span className="button-wrapper">
        <span className="icon">
          <i className="fa fa-angle-left" aria-hidden="true"></i>
        </span>
        <span className="text">prev page</span>
      </span>
    </button>
  </div>

  <div className="col-sm-6">
    <div className="pagination-wrapper">
      {[...Array(totalPages)].map((_, index) => (
        <a
          key={index}
          href="#"
          className={`pagination ${currentPage === index + 1 ? "active" : ""}`}
          onClick={(e) => {
            e.preventDefault();
            setCurrentPage(index + 1);
          }}
        >
          {index + 1}
        </a>
      ))}
    </div>
  </div>

  <div className="col-sm-3">
    <button
      onClick={() => {
        if (currentPage < totalPages) setCurrentPage(currentPage + 1);
      }}
      disabled={currentPage === totalPages}
      className="button size-1 style-5"
      style={{ backgroundColor: 'white', color: '#888888', padding:'1px 1px 1px 1px' }}
    >
      <span className="button-wrapper">
        <span className="icon">
          <i className="fa fa-angle-right" aria-hidden="true"></i>
        </span>
        <span className="text">Next page</span>
      </span>
    </button>
  </div>
</div>




        <div style={{ marginBottom: '70px' }}></div>
      </div>
    </div>
  );
};

export default Product;
