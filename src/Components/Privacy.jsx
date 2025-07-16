import React from 'react';
import '../Privacy.css';
import Footer from '../Footer';

const Privacy = () => {
  return (
    <>
      {/* Main Privacy Content */}
      <div
        className="content-wrapper privacy-page"
        style={{
          padding: '20px',
          fontFamily: 'Segoe UI, sans-serif',
          lineHeight: '1.8',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ textAlign: 'left', maxWidth: '968px', width: '100%' }}>
            <h1 className="privacy-title">
              <strong>Privacy Policy</strong>
            </h1>

            <p>
              User details, voluntarily provided by the user at the time of creating an account
              or at the time of purchase, are collected by Harmony. This may include but is not
              limited to Name, Billing Address, Shipping Address, GST Information, Contact
              Information, Email ID, Mobile Number, Payment Information, and any other details
              that you choose to provide.
            </p>

            <p>
              This information is used towards servicing your orders & ensuring that the best
              service is provided to you as a consumer.
            </p>

            <p>We do not sell, rent, or share any of your information.</p>

            <p>
              Harmony is operated by Yalamanchili Manufacturing Private Limited & is part of the
              Yalamanchili group. Any information, including personal information gathered, shall
              be shared with the Yalamanchili group towards provision of better services to our
              customers.
            </p>

            <p>We may be obligated to share your information to third parties only in the below conditions:</p>

            <ol>
              <li>
                1. To help investigate, prevent, or act regarding unlawful and illegal activities,
                suspected fraud, potential threat to the safety or security of any person,
                violations of Harmony terms of use or to defend against legal claims.
              </li>
              <li>
               2. Special circumstances such as compliance with subpoenas, court orders,
                requests/orders, notices from legal authorities or law enforcement agencies
                requiring such disclosure.
              </li>
            </ol>

            <p>Your information may be shared with us by third-party providers or aggregators.</p>
            <p>
              This policy may be updated periodically to ensure that our policies, procedures &
              practices are reflected in a true manner.
            </p>

            <p>
              Our service is intended to be used for adults who are 18 years of age or older. In
              case we have inadvertently collected the information of children, please do write
              to us at{' '}
              <a href="mailto:harmony@yalamanchili.in" className="email-link">
                harmony@yalamanchili.in
              </a>{' '}
              and we shall ensure that the information is deleted.
            </p>

            <p>
              For any queries, you may reach out to us at{' '}
              <a href="mailto:harmony@yalamanchili.in" className="email-link">
                harmony@yalamanchili.in
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Full-width Footer */}
      <div className="footer-full-wrapper">
        <Footer />
      </div>
    </>
  );
};

export default Privacy;
