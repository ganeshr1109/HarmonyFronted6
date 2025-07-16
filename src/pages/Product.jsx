import React, { useState, useEffect } from 'react';
import Card from '../Card';
import axios from 'axios';
import Footer from '../Footer';

const itemsPerPage = 8;

const Product = ({ source = 'product' }) => {
  const [productData, setProductData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const totalPages = Math.ceil(productData.length / itemsPerPage);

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

       const wrapperStyle = {
    width: "100vw",
    position: "relative",
    left: 0,
    margin: 0,
    padding: 0,
  };

  const sectionStyle = {
    width: "100%",
  };

  return (
    <>
      {/* Main Product Content */}
      <div  style={{ marginTop: '-100px' }}>
        <div className="container py-5" style={{ width:'90%',paddingTop: '135px' }}>
          <div className="row">
            {currentItems.map((product) => (
              <Card key={product.id} product={product} source={source} />
            ))}
          </div>

          {/* Pagination */}
          <div className="row text-center mt-4">
            <div className="col-sm-3">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
                className="button size-1 style-5"
                style={{ backgroundColor: 'white', color: '#888888', padding: '1px' }}
              >
                <span className="button-wrapper">
                  <span className="icon">
                    <i className="fa fa-angle-left" aria-hidden="true"></i>
                  </span>
                  <span className="text">Prev Page</span>
                </span>
              </button>
            </div>

            <div className="col-sm-6">
              <div className="pagination-wrapper">
                {[...Array(totalPages)].map((_, index) => (
                  <a
                    key={index}
                    href="#"
                    className={`pagination ${currentPage === index + 1 ? 'active' : ''}`}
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
                onClick={() =>
                  setCurrentPage((prev) => Math.min(prev + 1, totalPages))
                }
                disabled={currentPage === totalPages}
                className="button size-1 style-5"
                style={{ backgroundColor: 'white', color: '#888888', padding: '1px' }}
              >
                <span className="button-wrapper">
                  <span className="icon">
                    <i className="fa fa-angle-right" aria-hidden="true"></i>
                  </span>
                  <span className="text">Next Page</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
        <br />
        <br />
        <br />
        <br />
        <br />
        <br />
      {/* ✅ Full width Footer outside all containers */}
      {source !== 'home' && (
        <div >
          <div style={wrapperStyle}>
            <div style={sectionStyle}>
<Footer />
            </div>
          </div>
          
        </div>
      )}
    </>
  );
};

export default Product;
