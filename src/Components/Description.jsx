import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductDescription from "./ProductDescription";
import TechnicalSpecification from "./TechnicalSpecification";
import Footer from "../Footer";
import Swal from "sweetalert2";
import { useStateContext } from "../context/StateContext";

const Description = () => {
  const { id: productId } = useParams();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [qty, setQty] = useState(1);

  const { onAdd } = useStateContext();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`);
        const product = res.data.find((p) => p.id === productId);
        setSelectedProduct(product);
        if (product) setActiveImage(`/${product.image}`);
      } catch (error) {
        console.error("❌ Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  const handleAddToCart = () => {
    onAdd(selectedProduct, qty);
    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: `${qty} item${qty > 1 ? 's' : ''} added to cart`,
      showConfirmButton: false,
      timer: 1000,
      timerProgressBar: true,
      customClass: {
        popup: 'colored-toast'
      }
    });
    setQty(1);
  };

  if (loading) return <p>Loading product...</p>;
  if (!selectedProduct) return <p>Product not found.</p>;

  const productImages = [`/${selectedProduct.image}`];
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
      <div className="container">
        <div className="empty-space col-xs-b10 col-sm-b25 col-md-b50"></div>

        <div className="row">
          <div className="col-md-9 col-md-push-2" style={{ left: '8.666667%', width: '82%' }}>
            <div className="row">
              {/* LEFT: Image Section */}
              <div className="col-sm-6 col-xs-b30 col-sm-b0">
                <div className="main-product-slider-wrapper">
                  <div
                    className="product-big-preview-entry"
                    style={{
                      backgroundImage: `url(${encodeURI(activeImage)})`,
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                      width: "100%",
                      height: "350px",
                      borderRadius: "10px",
                    }}
                  ></div>
                  <div className="empty-space col-xs-b30 col-sm-b60"></div>
                  <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                    {productImages.map((img, idx) => (
                      <div
                        key={idx}
                        onClick={() => setActiveImage(img)}
                        style={{
                          border: activeImage === img ? "2px solid #000" : "1px solid #ccc",
                          borderRadius: "6px",
                          cursor: "pointer",
                          padding: "5px",
                          transition: "0.2s",
                        }}
                      >
                        <img src={img} alt={`Thumbnail ${idx}`} style={{ width: "100px" }} />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* RIGHT: Product Info */}
              <div className="col-sm-6" style={{ textAlign: "left" }}>
                <div className="simple-article size-3 grey col-xs-b5">{selectedProduct.brand}</div>
                <div className="h3 col-xs-b25">{selectedProduct.title}</div>

                <div className="row col-xs-b25">
                  <div className="col-sm-6">
                    <div className="simple-article size-5 grey">
                      PRICE: <span className="color">₹{selectedProduct.price || "N/A"}</span>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-sm-6">
                    <div className="simple-article size-3 col-xs-b5">
                      Input Voltage: <span className="grey">{selectedProduct.inputvoltage || "—"}</span>
                    </div>
                  </div>
                  <div className="col-sm-6 col-sm-text-right">
                    <div className="simple-article size-3 col-xs-b20">
                      Output Voltage: <span className="grey">{selectedProduct.outputvoltage || "—"}</span>
                    </div>
                  </div>
                </div>

                {/* 👉 Description */}
                <div
                  className="simple-article size-3 col-xs-b30"
                  dangerouslySetInnerHTML={{
                    __html: selectedProduct.description || "No description available.",
                  }}
                />

                {/* ✅ Quantity + Add to Cart */}
                <div className="d-flex justify-content-between align-items-center mt-4 flex-wrap" style={{ gap: '20px',display: 'flex'
, }}>
                  {/* Quantity Selector */}
                  <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                    <span style={{ fontWeight: '500' }}>Qty:</span>
                    <div style={{
                      display: "flex",
                      alignItems: "center",
                      border: "1px solid #ccc",
                      borderRadius: "8px",
                      overflow: "hidden",
                      height: "42px"
                    }}>
                      <button
                        onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                        style={{
                          width: "40px",
                          backgroundColor: "#f9f9f9",
                          border: "none",
                          fontSize: "20px",
                          fontWeight: "600",
                          cursor: "pointer",
                          color: "#333"
                        }}
                      >−</button>

                      <div style={{
                        width: "50px",
                        textAlign: "center",
                        fontSize: "16px",
                        fontWeight: "600",
                        backgroundColor: "#fff",
                        lineHeight: "42px",
                        userSelect: "none"
                      }}>{qty}</div>

                      <button
                        onClick={() => setQty(qty + 1)}
                        style={{
                          width: "40px",
                          backgroundColor: "#f9f9f9",
                          border: "none",
                          fontSize: "20px",
                          fontWeight: "600",
                          cursor: "pointer",
                          color: "#333"
                        }}
                      >+</button>
                    </div>
                  </div>

                  {/* Add to Cart Button */}
                  <div>
                    <button
                      onClick={handleAddToCart}
                      style={{
                        backgroundColor: "#ed1c24",
                        color: "#fff",
                        padding: "12px 50px",
                        border: "none",
                        borderRadius: "12px",
                        fontWeight: "bold",
                        fontSize: "14px",
                        letterSpacing: "1px",
                        cursor: "pointer"
                      }}
                    >
                      ADD TO CART
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="tabs-block" style={{ marginTop: "40px" }}>
              <div className="tabulation-menu-wrapper text-center">
                <div className="tabulation-title simple-input">More Info</div>
                <ul
                  className="tabulation-toggle"
                  style={{ display: "flex", justifyContent: "center", gap: "20px", listStyle: "none", padding: 0 }}
                >
                  <li>
                    <button
                      onClick={() => setActiveTab('description')}
                      className={`tab-menu ${activeTab === 'description' ? 'active' : ''}`}
                      style={{
                        background: activeTab === 'description' ? '#ed2227' : '#eee',
                        color: activeTab === 'description' ? '#fff' : '#333',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      Description
                    </button>
                  </li>
                  <li>
                    <button
                      onClick={() => setActiveTab('specs')}
                      className={`tab-menu ${activeTab === 'specs' ? 'active' : ''}`}
                      style={{
                        background: activeTab === 'specs' ? '#ed2227' : '#eee',
                        color: activeTab === 'specs' ? '#fff' : '#333',
                        padding: '10px 20px',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer',
                      }}
                    >
                      Technical Specs
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tab-content" style={{ marginTop: "20px", padding: "20px", borderRadius: "8px", textAlign: 'left' }}>
                {activeTab === "description" && (
                  <ProductDescription selectedProduct={selectedProduct} />
                )}
                {activeTab === "specs" && (
                  <TechnicalSpecification />
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
       <div style={wrapperStyle}>
            <div style={sectionStyle}>
<Footer />
            </div>
          </div>
      
    </>
  );
};

export default Description;
