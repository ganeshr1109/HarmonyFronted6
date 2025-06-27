import React, { useState } from 'react';
import Card from '../Card';

const productData = [/* your productData stays unchanged */];

const VoltageSelector = () => {
  const [device, setDevice] = useState('');
  const [subOption, setSubOption] = useState('');
  const [voltage, setVoltage] = useState('');
  const [showSubOptions, setShowSubOptions] = useState(false);
  const [showVoltage, setShowVoltage] = useState(false);
  const [showRecommendation, setShowRecommendation] = useState(false);

  const handleDeviceChange = (e) => {
    const value = e.target.value;
    setDevice(value);
    setShowSubOptions(true);
    setShowVoltage(false);
    setShowRecommendation(false);
  };

  const handleSubOptionChange = (e) => {
    setSubOption(e.target.value);
    setShowVoltage(true);
    setShowRecommendation(false);
  };

  const handleVoltageChange = (e) => {
    setVoltage(e.target.value);
    setShowRecommendation(true);
  };

  return (
    <>
      <div className="content-margins grey " >
      <div className="empty-space col-xs-b35 col-md-b70"></div>

      <div className="container2">
        <h1 style={{ fontSize: 'x-large', fontWeight: 'bold' }}>Voltage Stabilizer Selector</h1>

        <label htmlFor="device">What device are you looking to protect?</label>
        <select id="device" value={device} onChange={handleDeviceChange}>
          <option value="">Select a device</option>
          <option value="AC">Air Conditioner</option>
          <option value="Fridge">Refrigerator</option>
          <option value="TV">TV Unit</option>
        </select>

        {showSubOptions && (
          <div>
            <label htmlFor="subOptions">What is the capacity/size of your device?</label>
            <select id="subOptions" value={subOption} onChange={handleSubOptionChange}>
              <option value="">Select capacity</option>
              <option value="Small">Small</option>
              <option value="Medium">Medium</option>
              <option value="Large">Large</option>
            </select>
          </div>
        )}

        {showVoltage && (
          <div>
            <label htmlFor="voltage">Do you have issues with high or low voltage?</label>
            <select id="voltage" value={voltage} onChange={handleVoltageChange}>
              <option value="">Select an issue</option>
              <option value="High">High Voltage</option>
              <option value="Low">Low Voltage</option>
              <option value="Both">Both/Unsure</option>
            </select>
          </div>
        )}

        {showRecommendation && (
          <div id="recommendation">
            <h2>Your Recommendation:</h2>
            <div className="recommended-container">
              <div className="col-sm-12">
                {/* You can apply better recommendation logic here. For now, showing first product */}
                <Card product={productData[0]} />
              </div>
            </div>
          </div>
        )}
      </div>

      <div style={{ paddingTop: '135px' }} className="container py-5">
        <div className="row">
          {productData.map((product) => (
            <Card key={product.id} product={product} />
          ))}
        </div>
      </div>
      </div>
    </>
  );
};

export default VoltageSelector;
