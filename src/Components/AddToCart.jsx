import React, { useState } from "react";
import { FaStar, FaRegStar, FaRegHeart, FaFacebook, FaTwitter, FaLinkedin, FaGooglePlus, FaPinterestP } from "react-icons/fa";


const AddToCart = () => {
  const [quantity, setQuantity] = useState(1);

  const increment = () => setQuantity(prev => prev + 1);
  const decrement = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <div className="col-sm-6">
      <div className="simple-article size-3 grey col-xs-b5">SMART WATCHES</div>
      <div className="h3 col-xs-b25">watch 42mm smartwatch</div>

      <div className="row col-xs-b25">
        <div className="col-sm-6">
          <div className="simple-article size-5 grey">PRICE: <span className="color">$225.00</span></div>
        </div>
        <div className="col-sm-6 col-sm-text-right">
          <div className="rate-wrapper align-inline">
            <FaStar /><FaStar /><FaStar /><FaStar /><FaStarO />
          </div>
          <div className="simple-article size-2 align-inline">128 Reviews</div>
        </div>
      </div>

      <div className="row">
        <div className="col-sm-6">
          <div className="simple-article size-3 col-xs-b5">ITEM NO.: <span className="grey">127-#5238</span></div>
        </div>
        <div className="col-sm-6 col-sm-text-right">
          <div className="simple-article size-3 col-xs-b20">AVAILABLE.: <span className="grey">YES</span></div>
        </div>
      </div>

      <div className="simple-article size-3 col-xs-b30">
        Vivamus in tempor eros. Phasellus rhoncus in nunc sit amet mattis. Integer in ipsum vestibulum, molestie arcu ac, efficitur tellus. Phasellus id vulputate erat.
      </div>

      <div className="row col-xs-b40">
        <div className="col-sm-3">
          <div className="h6 detail-data-title size-1">size:</div>
        </div>
        <div className="col-sm-9">
          <select className="SlectBox">
            <option disabled selected>Choose size</option>
            <option value="volvo">Volvo</option>
            <option value="saab">Saab</option>
            <option value="mercedes">Mercedes</option>
            <option value="audi">Audi</option>
          </select>
        </div>
      </div>

      <div className="row col-xs-b40">
        <div className="col-sm-3">
          <div className="h6 detail-data-title">color:</div>
        </div>
        <div className="col-sm-9">
          <div className="color-selection size-1">
            {["#a7f050", "#50e3f0", "#eee", "#4d900c", "#edb82c", "#7d3f99", "#3481c7", "#bf584b"].map((color, index) => (
              <div key={index} className={`entry ${index === 0 ? "active" : ""}`} style={{ color }}></div>
            ))}
          </div>
        </div>
      </div>

      <div className="row col-xs-b40">
        <div className="col-sm-3">
          <div className="h6 detail-data-title size-1">quantity:</div>
        </div>
        <div className="col-sm-9">
          <div className="quantity-select">
            <span className="minus" onClick={decrement}>-</span>
            <span className="number">{quantity}</span>
            <span className="plus" onClick={increment}>+</span>
          </div>
        </div>
      </div>

      <div className="row m5 col-xs-b40">
        <div className="col-sm-6 col-xs-b10 col-sm-b0">
          <a className="button size-2 style-2 block" href="#">
            <span className="button-wrapper">
              <span className="icon"><img src={icon} alt="cart-icon" /></span>
              <span className="text">add to cart</span>
            </span>
          </a>
        </div>
        <div className="col-sm-6">
          <a className="button size-2 style-1 block noshadow" href="#">
            <span className="button-wrapper">
              <span className="icon"><FaHeartO /></span>
              <span className="text">add to favourites</span>
            </span>
          </a>
        </div>
      </div>

      <div className="row">
        <div className="col-sm-3">
          <div className="h6 detail-data-title size-2">share:</div>
        </div>
        <div className="col-sm-9">
          <div className="follow light">
            <a className="entry" href="#"><FaFacebook /></a>
            <a className="entry" href="#"><FaTwitter /></a>
            <a className="entry" href="#"><FaLinkedin /></a>
            <a className="entry" href="#"><FaGooglePlus /></a>
            <a className="entry" href="#"><FaPinterestP /></a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddToCart;
