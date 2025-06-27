import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Description = () => {
  const { id: productId } = useParams();
  const navigate = useNavigate();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await axios.get(`${import.meta.env.VITE_API_URL}/api/products`);
        console.log("✅ All Products from API:", res.data); // 🔍 View all products

        const product = res.data.find((p) => p.id === productId);
        setSelectedProduct(product);
        if (product) {
          setActiveImage(`/${product.image}`);
        }
      } catch (error) {
        console.error("❌ Failed to fetch product:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [productId]);

  if (loading) return <p>Loading product...</p>;
  if (!selectedProduct) return <p>Product not found.</p>;

  const productImages = [`/${selectedProduct.image}`];


    const handleAddToCart = () => {
    onAdd(product, qty);
    showToast();
  };

  return (
    <div className="container">
      <div className="empty-space col-xs-b15 col-sm-b50 col-md-b100"></div>
      <div className="row">
        <div className="col-md-9 col-md-push-2">
          <div className="row">
            {/* LEFT: Image section */}
            <div className="col-sm-6 col-xs-b30 col-sm-b0">
              <div className="main-product-slider-wrapper">
                <div
                  className="product-big-preview-entry"
                  style={{
                    backgroundImage: `url(${encodeURI(activeImage)})`,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    width: "100%",
                    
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
            <div className="col-sm-6"style={{textAlign:"left"}}>
              <div className="simple-article size-3 grey col-xs-b5">{selectedProduct.brand}</div>
              <div className="h3 col-xs-b25">{selectedProduct.title}</div>

              <div className="row col-xs-b25">
                <div className="col-sm-6" >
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

              <div className="simple-article size-3 col-xs-b30">{selectedProduct.description}</div>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs-block">
            <div className="tabulation-menu-wrapper text-center">
              <div className="tabulation-title simple-input">description</div>
              <ul className="tabulation-toggle">
                <li>
                  <a
                    className="tab-menu active"
                    style={{ cursor: "pointer" }}
                  onClick={handleAddToCart}
                  >
                    Add To Cart
                  </a>
                </li>
              </ul>
            </div>
            <div className="empty-space col-xs-b30 col-sm-b60"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Description;
