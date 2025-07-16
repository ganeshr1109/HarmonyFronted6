// Contact.jsx
import React from 'react';
import Footer from '../Footer';
const Contact = () => {
  return (
    <>
      <div
        className="block-entry fixed-background"
        style={{ backgroundImage: 'url(img/background-3.jpg)' }}
      >
        <div className="container-fluid">
          <div className="row">
            <div className="col-sm-6 col-sm-offset-3">
              <div className="cell-view simple-banner-height text-center">
                <div className="empty-space col-xs-b35 col-sm-b70"></div>
                <h1 className="h1 light">contact us</h1>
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
      <div className="empty-space col-xs-b35 col-md-b70"></div>

      <div className="container">
        <div className="text-center">
          <div className="simple-article size-3 grey uppercase col-xs-b5">our contacts</div>
          <div className="h2">we ready for your questions</div>
          <div className="title-underline center"><span></span></div>
        </div>
      </div>

      <div className="empty-space col-sm-b15 col-md-b50"></div>

      <div className="container">
        <div className="row">
          {[
            {
              icon: 'img/icon-25.png',
              title: 'address',
              description: 'HARMONY\'s ADDRESS',
            },
            {
              icon: 'img/icon-23.png',
              title: 'phone',
              description: <a href="tel:+35235551238745">NO. HERE</a>,
            },
            {
              icon: 'img/icon-28.png',
              title: 'email',
              description: <a href="mailto:">EMAIL HERE</a>,
            },
            {
              icon: 'img/icon-26.png',
              title: 'Follow us',
              description: (
                <div className="follow light">
                  <a className="entry" href="#"><i className="fa fa-facebook"></i></a>
                  <a className="entry" href="#"><i className="fa fa-instagram"></i></a>
                  <a className="entry" href="#"><i className="fa fa-linkedin"></i></a>
                </div>
              ),
            }
          ].map((item, index) => (
            <div className="col-sm-3" key={index}>
              <div className="icon-description-shortcode style-1">
                <img className="icon" src={item.icon} alt="" />
                <div className="title h6">{item.title}</div>
                <div
                  className="description simple-article size-2"
                  style={item.title === 'phone' ? { lineHeight: '26px' } : {}}
                >
                  {item.description}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="empty-space col-xs-b25 col-sm-b50"></div>

      <div className="container">
        <div className="map-wrapper">
          <iframe
            style={{ height: '400px', width: '100%', border: 0 }}
            frameBorder="0"
            title="map"
             src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d7777.032477269655!2d80.203559!3d12.938784!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a525c35cf23c0ad%3A0x6fe3aba9933b0347!2sIIT%20Colony%2C%20Pallikaranai%2C%20Chennai%2C%20Tamil%20Nadu%20600100%2C%20India!5e0!3m2!1sen!2sus!4v1752294321522!5m2!1sen!2sus" 

          ></iframe>
        </div>
      </div>

      <div className="empty-space col-xs-b25 col-sm-b50"></div>

      <div className="container">
        <h4 className="h4 text-center col-xs-b25">have a question?</h4>
        <div className="row">
          <div className="col-md-10 col-md-offset-1">
            <form className="contact-form">
              <div className="row m5">
                {[
                  { placeholder: 'Name', name: 'name' },
                  { placeholder: 'Email', name: 'email' },
                  { placeholder: 'Phone', name: 'phone' },
                  { placeholder: 'Subject', name: 'subject' },
                ].map((field, index) => (
                  <div className="col-sm-6" key={index}>
                    <input
                      className="simple-input col-xs-b20"
                      type="text"
                      placeholder={field.placeholder}
                      name={field.name}
                    />
                  </div>
                ))}
                <div className="col-sm-12" >
                  <textarea
                    className="simple-input col-xs-b20"
                    placeholder="Your message"
                    name="message"
                  ></textarea>
                </div>
                <div className="col-sm-12"style={{marginBottom:'90px'}}>
                  <div className="text-center">
                    <div className="button size-2 style-3">
                      <span className="button-wrapper">
                        <span className="icon"><img src="img/icon-4.png" alt="" /></span>
                        <span className="text">send message</span>
                      </span>
                      <input type="submit" />
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default Contact;
