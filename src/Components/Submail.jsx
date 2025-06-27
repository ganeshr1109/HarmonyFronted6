import React from 'react';

const Submail = () => {
  return (
    <div className="content-margins grey">
    <div className="container">
      <div className="cell-view simple-banner-height text-center">
       

        <div className="simple-article grey uppercase size-5 col-xs-b5">
          <span className="color">special offers</span> for{' '}
          <span className="color">YALAMANCHILI FAMILY</span> subscribers
        </div>

        <h3 className="h3 col-xs-b15">
          Launch Offers<span className="color">+</span> discount system{' '}
          <span className="color">+</span> best prices
        </h3>

        <div className="simple-article size-3 col-xs-b25 col-sm-b50">
          Description
        </div>

        <div className="single-line-form">
          <input
            className="simple-input"
            type="text"
            placeholder="Enter your email"
          />
          <div className="button size-2 style-3">
            <span className="button-wrapper">
              <span className="icon">
                <img src="img/icon-4.png" alt="submit icon" />
              </span>
              <span className="text">submit</span>
            </span>
            <input type="submit" value="" />
          </div>
        </div>

        <div className="empty-space col-xs-b35"></div>
      </div>
    </div>
    </div>
    
  );
};

export default Submail;
