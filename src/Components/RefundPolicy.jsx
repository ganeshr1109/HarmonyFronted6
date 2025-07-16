import React from 'react';
import '../css/RefundPolicy.css';
import Footer from '../Footer';

const RefundPolicy = () => {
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
      <div
        className="content-wrapper"
        style={{
          padding: '20px',
          fontFamily: 'Segoe UI, sans-serif',
          lineHeight: '1.8',
        }}
      ><div style={{ display: 'flex', justifyContent: 'center' }}>
  <div style={{ textAlign: 'left', maxWidth: '968px', width: '100%' }}>
        <h1 style={{ color: '#52361d' }}>
          <strong>Refund Policy</strong>
        </h1>
        

        <p>The following policy shall define the refund process on the Prakruti website.</p>
        <p>
          Refunds shall be processed within 7 calendar days from the date of purchase. Beyond 7
          days, any refund requests shall not be processed.
        </p>
        <p>You are eligible for a return only under the following circumstances:</p>
        <ul>
          <li>
            1. If the parcel, package or product received is damaged or defective & is beyond
            acceptable condition.
          </li>
          <li>2. If the wrong or incorrect items have been delivered.</li>
          <li>3. If the product or parts of the product are found to be damaged or missing.</li>
        </ul>

        <p>Refunds are processed as per the below conditions:</p>
        <ul>
          <li>1. The item must be returned in the same original packaging.</li>
          <li>2. The original purchase receipt must be available.</li>
          <li>
            3. The item must be unused and in the same condition as it was delivered to you.
          </li>
        </ul>

        <p>
          To initiate a refund, please send an email to{' '}
          <a href="mailto:prakruti@yalamanchili.in" style={{ color: 'blue' }}>
            prakruti@yalamanchili.in
          </a>
          . You shall be responsible for paying for all return costs, including shipping and
          transport till the offices of Prakruti.
        </p>

        <p>
          The item received shall be evaluated & the appropriate refund amount shall be
          determined. An item not in its original packaging or without its original purchase
          receipt shall not be eligible for a refund.
        </p>

        <p>
          The product must be returned within 3 working days of raising the return request.
          Beyond 3 working days, no refund will be processed.
        </p>

        <p>
          Once the refund is approved, the amount post deduction of the return shipping charges
          shall be credited back in the original method of payment.
        </p>

        <p>
          In case you have not received your refund within 7 working days of the date of
          initiation of refund, please write to us at{' '}
          <a href="mailto:prakruti@yalamanchili.in" style={{ color: 'blue' }}>
            prakruti@yalamanchili.in
          </a>
          .
        </p>

        <p>
          For any queries, you may reach out to us at{' '}
          <a href="mailto:prakruti@yalamanchili.in" style={{ color: 'blue' }}>
            prakruti@yalamanchili.in
          </a>
          .
        </p>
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

export default RefundPolicy;
