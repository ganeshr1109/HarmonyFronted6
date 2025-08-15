import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";
import ProductDescription from "./ProductDescription";
import TechnicalSpecification from "./TechnicalSpecification";
import Footer from "../Footer";
import Swal from "sweetalert2";
import { useStateContext } from "../context/StateContext.jsx";  // <-- Import your context here
import "../css/Description.css";

const Description = () => {
  const { id: productId } = useParams();
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  const [qty, setQty] = useState(1);

  const { onAdd } = useStateContext();  // <-- Destructure onAdd from context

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
    if (!selectedProduct) return;

    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please log in first");
      return;
    }

    onAdd(selectedProduct, qty);  // Use context method to add to cart

    Swal.fire({
      toast: true,
      position: 'top-end',
      icon: 'success',
      title: `${qty} item${qty > 1 ? 's' : ''} added to cart`,
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
      customClass: { popup: 'colored-toast' }
    });
  };

  if (loading) return <p>Loading product...</p>;
  if (!selectedProduct) return <p>Product not found.</p>;

  const productImages = [`/${selectedProduct.image}`];

  return (
    <>
      <div className="container description-container">
        <div className="empty-space col-xs-b10 col-sm-b25 col-md-b50"></div>
        <div className="row">
          <div className="col-md-9 col-md-push-2">
            <div className="row">
              {/* LEFT: Image Section */}
              <div className="col-md-6 col-12 main-product-slider-wrapper">
                <div
                  className="product-big-preview-entry"
                  style={{
                    backgroundImage: `url(${encodeURI(activeImage)})`,
                  }}
                ></div>
                <div className="empty-space col-xs-b30 col-sm-b60"></div>
                <div className="thumbnail-row">
                  {productImages.map((img, idx) => (
                    <div
                      key={idx}
                      className={`thumbnail-wrapper ${activeImage === img ? "active" : ""}`}
                      onClick={() => setActiveImage(img)}
                    >
                      <img
                        src={img}
                        alt={`Thumbnail ${idx}`}
                        className="thumbnail-img"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* RIGHT: Product Info */}
              <div className="col-md-6 col-12 product-info">
                <div className="simple-article size-3 grey col-xs-b5">{selectedProduct.brand}</div>
                <div className="h3 col-xs-b25">{selectedProduct.title}</div>

                <div className="row col-xs-b25">
                  <div className="col-12 col-sm-6">
                    <div className="simple-article size-5 grey">
                      PRICE: <span className="color">₹{selectedProduct.price || "N/A"}</span>
                    </div>
                  </div>
                </div>

                <div className="row">
                  <div className="col-12 col-sm-6">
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

                <div
                  className="simple-article size-3 col-xs-b30"
                  dangerouslySetInnerHTML={{
                    __html: selectedProduct.description || "No description available.",
                  }}
                />

                {/* Quantity + Add to Cart */}
                <div style={{ display: 'flex' }}>
                  <div className="qty-wrapper mt-4">
                    <div className="qty-selector">
                      <span className="qty-label">Qty:</span>
                      <div className="qty-control">
                        <button type="button" onClick={() => setQty(qty > 1 ? qty - 1 : 1)}>−</button>
                        <div className="qty-display">{qty}</div>
                        <button type="button" onClick={() => setQty(qty + 1)}>+</button>
                      </div>
                    </div>

                    <div>
                      <button
                        type="button"
                        className="add-to-cart-btn"
                        onClick={handleAddToCart}
                      >
                        ADD TO CART
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Tabs */}
            <div className="tabs-block">
              <div className="tabulation-menu-wrapper text-center">
                <ul className="tabulation-toggle">
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTab('description')}
                      className={`tab-menu ${activeTab === 'description' ? 'active' : ''}`}
                    >
                      Description
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setActiveTab('specs')}
                      className={`tab-menu ${activeTab === 'specs' ? 'active' : ''}`}
                    >
                      Technical Specs
                    </button>
                  </li>
                </ul>
              </div>

              <div className="tab-content">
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

      <div className="full-width-footer-wrapper">
        <Footer />
      </div>
    </>
  );
};

export default Description;
