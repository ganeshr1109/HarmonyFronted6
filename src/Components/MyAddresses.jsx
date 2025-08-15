import React from "react";
import "../css/MyAddresses.css";

const MyAddresses = () => {
  return (
    <div className="my-addresses-container">
      <h2 className="my-addresses-title">Your Addresses</h2>

      <div className="addresses-grid">
        {/* Add Address Full Width */}
        <div className="add-address-card full-width">
          + Add address
        </div>

        {/* Example Address Cards */}
        <div className="address-card">
          <h3 className="address-type">Home</h3>
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Mobile:</strong> +91 9876543210</p>
          <p><strong>Address:</strong> 123 MG Road, Near Market</p>
          <p><strong>City:</strong> Mumbai</p>
          <p><strong>State:</strong> Maharashtra</p>
          <p><strong>Pin Code:</strong> 400001</p>
          <div className="address-buttons">
            <button className="btn red">Edit</button>
            <button className="btn red">Delete</button>
          </div>
        </div>
         <div className="address-card">
          <h3 className="address-type">Home</h3>
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Mobile:</strong> +91 9876543210</p>
          <p><strong>Address:</strong> 123 MG Road, Near Market</p>
          <p><strong>City:</strong> Mumbai</p>
          <p><strong>State:</strong> Maharashtra</p>
          <p><strong>Pin Code:</strong> 400001</p>
          <div className="address-buttons">
            <button className="btn red">Edit</button>
            <button className="btn red">Delete</button>
          </div>
        </div>
         <div className="address-card">
          <h3 className="address-type">Home</h3>
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Mobile:</strong> +91 9876543210</p>
          <p><strong>Address:</strong> 123 MG Road, Near Market</p>
          <p><strong>City:</strong> Mumbai</p>
          <p><strong>State:</strong> Maharashtra</p>
          <p><strong>Pin Code:</strong> 400001</p>
          <div className="address-buttons">
            <button className="btn red">Edit</button>
            <button className="btn red">Delete</button>
          </div>
        </div>

        <div className="address-card">
          <h3 className="address-type">Office</h3>
          <p><strong>Name:</strong> John Doe</p>
          <p><strong>Mobile:</strong> +91 9876543210</p>
          <p><strong>Address:</strong> 456 IT Park, 4th Floor</p>
          <p><strong>City:</strong> Pune</p>
          <p><strong>State:</strong> Maharashtra</p>
          <p><strong>Pin Code:</strong> 411001</p>
          <div className="address-buttons">
            <button className="btn red">Edit</button>
            <button className="btn red">Delete</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyAddresses;
