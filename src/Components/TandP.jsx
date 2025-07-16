import React from "react";
import '../css/TandP.css';
import Footer from "../Footer";

const TandP = () => {
  return (
    <>
      <div
        className="content-wrapper tandp-page"
        style={{
          padding: '20px',
          fontFamily: 'Segoe UI, sans-serif',
          lineHeight: '1.8',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <div style={{ textAlign: 'left', maxWidth: '968px', width: '100%' }}>
            <h1 className="tandp-heading">
              <strong>Terms & Conditions</strong>
            </h1>

            <p>
              The services available on this website are subject to the following terms & conditions. The terms and conditions outlined here, henceforth referred to as <strong>Terms</strong> govern the access to and use of this website,{' '}
              <a className="tandp-link" href="https://www.productsofharmony.com">
                www.gandhianindia.in/home
              </a>, henceforth referred to as <strong>Website</strong> and any services provided therein, henceforth referred to as <strong>Services</strong>. By visiting, accessing or utilizing the services on our website, you shall agree to be bound by these Terms & Conditions.
            </p>

            <p>
              The website shall be used for lawful purposes as intended by the provider & in accordance to these terms. You shall not engage in any unlawful activity that interferes with or disrupts the functioning of the website.
            </p>

            <p>
              The information available on the website is curated & true to the best of our knowledge. The information & content published is for general consumption & shall assist in making an informed decision. However, if the information were to be inaccurate due to reasons beyond our control that may include receipt of inaccurate, partial or incomplete information, typographical errors, technical errors or otherwise, <strong>Handloom</strong> shall not be held liable. Any such details found shall be modified & updated and we hold no obligation to update the customers of changes made. It is agreed that it is the responsibility of the consumer, customer or website visitor to keep track of the changes being made.
            </p>

            <p>
              The products provided, including samples, are for personal use only. They may not be sold or resold.
            </p>

            <p>
              <strong>Handloom</strong> is operated by Yalamanchili Manufacturing Private Limited & is part of the Yalamanchili group. Any information, including personal information gathered, shall be shared with the Yalamanchili group towards provision of better services to our customers.
            </p>

            <p>
              It may be asked of you to create a user account to avail certain services. It is the sole responsibility of the consumer to maintain the confidentiality of the account credentials & for all activity that happens through the account on the website. You shall agree to provide only accurate information at the time of creating the account.
            </p>

            <p>
              All content on the website, including but not limited to static text, graphics, images, logos, animations, software, themes, are solely owned by Yalamanchili Manufacturing Private Limited or its licensors and are protected by intellectual property laws. You may not, in any circumstance, reproduce, distribute, modify or recreate these items.
            </p>

            <p>
              <strong>Handloom</strong> or <strong>Handloom Living</strong>, its logos, artwork & associated content are solely owned by Yalamanchili Manufacturing Private Limited.
            </p>

            <p>
              The Service may allow users to submit or share content, including reviews, comments, or other materials. By submitting content to the Website, you grant us a non-exclusive, royalty-free, perpetual, and worldwide license to use, modify, reproduce, and distribute that content for any purpose.
            </p>

            <p>
              The website may contain links to third party websites & sources. <strong>Handloom</strong> holds no responsibility for the content, the policies & terms of the third party website & sources and does not endorse them either. You may visit these websites at your own risk.
            </p>

            <p>
              To the fullest extent permitted by law, <strong>Handloom</strong> and its employees, officers, directors, officials and affiliates shall not be liable for any direct, indirect, incidental, special, consequential, or exemplary damages arising out of or in connection with your use of the Website or the Service.
            </p>

            <p>
              You agree to indemnify and hold <strong>Handloom</strong> and its employees, officers, directors, officials and affiliates harmless from and against any claims, liabilities, damages, losses, and expenses, including reasonable attorneys' fees, arising out of or in connection with your use of the Website, violation of these Terms.
            </p>

            <p>
              For any queries, you may reach out to us at{' '}
              <a className="tandp-link" href="mailto:harmony@yalamanchili.in">
                harmony@yalamanchili.in
              </a>
            </p>
          </div>
        </div>
      </div>

      <div style={{ width: "100vw", position: "relative", left: 0, margin: 0, padding: 0 }}>
        <div style={{ width: "100%" }}>
          <Footer />
        </div>
      </div>
    </>
  );
};

export default TandP;
