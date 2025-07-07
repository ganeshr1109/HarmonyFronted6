import React from 'react';
import Footer from '../Footer';
const Contact = () => {
  return (
    <>
      <div className="block-entry fixed-background" style={{ backgroundImage: 'url(img/about.png)' }}>
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-6 col-sm-offset-3">
              <div className="cell-view simple-banner-height text-center">
                <div className="empty-space col-xs-b35 col-sm-b70"></div>
                <h1 className="h1 light">we are Harmony</h1>
                <div className="title-underline center"><span></span></div>
                <div className="simple-article light transparent size-4">
                  Harmony: Energizing Your Home with Stability
                </div>
                <div className="empty-space col-xs-b35 col-sm-b70"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="empty-space col-xs-b35 col-md-b70"></div>

      <div className="container">
        <div className="row">
         <div className="col-sm-5" style={{ textAlign: 'left' }}>

            <div className="h2">Our Brand Philosophy</div>
            <div className="title-underline left"><span></span></div>
            <div className="simple-article size-4 grey">
              Empowering lives with affordable excellence, built on trust, transparency, and a commitment to quality.
            </div>
          </div>
          <div className="col-sm-7">
            <div className="simple-article size-4">
              <p style={{ textAlign: 'justify' }}>
                At Harmony, our philosophy is deeply rooted in the principles of the Yalamanchili Group. We believe in
                creating products that are not only affordable and accessible but also uphold the highest standards of
                quality. Our commitment to transparency and customer service is unwavering, as we strive to build trust
                and long-lasting relationships with our customers.
              </p>
              <p style={{ textAlign: 'justify' }}>
                Every product we develop is designed with the user in mind, ensuring reliability, efficiency, and value.
                We are dedicated to contributing to the development of our country by providing solutions that enhance
                everyday living and support the growth of our communities.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="empty-space col-xs-b35 col-md-b70"></div>

      <div className="container">
        <div className="row">
         <div className="col-sm-5" style={{ textAlign: 'left' }}>

            <div className="h2">Our Vision</div>
            <div className="title-underline left"><span></span></div>
            <div className="simple-article size-4 grey">
              Leading the way to a brighter future with innovative solutions that enrich homes and build the nation.
            </div>
          </div>
          <div className="col-sm-7">
            <div className="simple-article size-4">
              <p style={{ textAlign: 'justify' }}>
                Our vision at Harmony is to be the leading provider of electric appliances that empower and enrich lives.
                We aim to make high-quality, reliable products available to everyone, ensuring that our innovations are
                within reach for all segments of society. By maintaining transparency in all our operations, we build
                trust and confidence with our customers, assuring them that they are receiving the best value and service.
              </p>
              <p style={{ textAlign: 'justify' }}>
                Our dedication extends beyond business; we are committed to being a catalyst for progress and development
                in the nation. We envision a future where our products not only meet the needs of today but also contribute
                to a sustainable and prosperous tomorrow.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="empty-space col-xs-b35 col-md-b70"></div>

      <div className="container"style={{ textAlign: 'left' }}>
        <div className="h2" style={{ justifyContent: 'center' }}>Key Pillars</div>
        <div className="title-underline left"><span></span></div>
        <div className="simple-article size-4">
          <p style={{ textAlign: 'justify' }}>
            <h6>Affordability and Accessibility</h6>
            We ensure our products are priced competitively, making advanced technology and high-quality appliances
            accessible to a wide range of customers.
          </p>
          <p style={{ textAlign: 'justify' }}>
            <h6>High-Quality Standards</h6>
            Every product is manufactured with precision and care, adhering to stringent quality control measures to
            guarantee performance and durability.
          </p>
          <p style={{ textAlign: 'justify' }}>
            <h6>Transparency</h6>
            We operate with honesty and openness, providing clear information about our products and services, and
            maintaining ethical practices in all our dealings.
          </p>
          <p style={{ textAlign: 'justify' }}>
            <h6>Customer-Centric Service</h6>
            Our customers are at the heart of everything we do. We offer comprehensive support and service, ensuring a
            positive and satisfying experience.
          </p>
          <p style={{ textAlign: 'justify' }}>
            <h6>Nation-Building</h6>
            By producing reliable and efficient appliances, we contribute to the growth and development of our country,
            supporting infrastructure and improving the quality of life for our citizens.
          </p>
          <div className="title-underline left"><span></span></div>
          <br />
          <h6 style={{ textAlign: 'justify' }}>
            At Harmony, we are more than just a brand; we are a part of a larger mission to create a better, more connected
            world through our commitment to excellence, integrity, and innovation.
          </h6>
        </div>
      </div>

      <br /><br /><br />
      <Footer/>
    </>
    
  );
};

export default Contact;
