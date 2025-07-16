import React from "react";

const ProductDescription = () => {
  return (
    <div className="tab-entry visible">
      <div className="row">
        <div className="empty-space col-xs-b25"></div>
        <div className="h5">Product Description</div>
        <div className="empty-space col-xs-b20"></div>
        <div className="simple-article size-2">
          You can protect your air conditioner from voltage fluctuations with the Harmony M1 KVA Voltage Stabilizer. It is compatible with air conditioners of up to 1.5 tonnes. Featuring integrated circuit technology, this voltage stabilizer swiftly corrects input voltage to safeguard your AC. Additionally, a metal oxide varistor in this stabilizer ensures protection against unexpected high voltage, keeping your AC safe from potential damage.
        </div>
        <br /><br />
        <div className="col-sm-6 col-xs-b30 col-sm-b0">
          <div className="simple-article">
            <img className="rounded-image" src="/img/cpu.png" style={{ height: "170px" }} alt="" />
          </div>
          <div className="empty-space col-xs-b25"></div>
          <div className="h5">Protective IC Technology</div>
          <div className="empty-space col-xs-b20"></div>
          <div className="simple-article size-2">
            Integrated Circuit technology works rapidly to correct the input voltage and keep your connected devices safe.
          </div>
        </div>
        <div className="col-sm-6">
          <div className="simple-article">
            <img className="rounded-image" src="/img/spike.png" style={{ height: "170px" }} alt="" />
          </div>
          <div className="empty-space col-xs-b25"></div>
          <div className="h5">Effective Spike Protection</div>
          <div className="empty-space col-xs-b20"></div>
          <div className="simple-article size-2">
            A metal oxide varistor in this voltage stabilizer can safeguard your connected devices against unwanted high voltage.
          </div>
        </div>
      </div>

      <div className="row">
        <div className="empty-space col-xs-b25"></div>
        <div className="empty-space col-xs-b20"></div>
        <br /><br />
        <div className="col-sm-6 col-xs-b30 col-sm-b0">
          <div className="simple-article">
            <img className="rounded-image" src="/img/wide1.png" style={{ height: "170px" }} alt="" />
          </div>
          <div className="empty-space col-xs-b25"></div>
          <div className="h5">Wide Working Range</div>
          <div className="empty-space col-xs-b20"></div>
          <div className="simple-article size-2">
            Thanks to a wide working range of 180 to 270 V and a 3 A capacity, this voltage stabilizer is suitable for areas with high and low voltage fluctuations
          </div>
        </div>
        <div className="col-sm-6">
          <div className="simple-article">
            <img className="rounded-image" src="/img/protec.png" style={{ height: "170px" }} alt="" />
          </div>
          <div className="empty-space col-xs-b25"></div>
          <div className="h5">Thermal Overload Protection</div>
          <div className="empty-space col-xs-b20"></div>
          <div className="simple-article size-2">
            When the temperature inside this voltage stabilizer rises due to device malfunction, it quickly cuts off the output to protect the device from further damage or burnout.
          </div>
        </div>
      </div>

      <div className="row">
        <div className="empty-space col-xs-b25"></div>
        <div className="empty-space col-xs-b20"></div>
        <br /><br />
        <div className="col-sm-6 col-xs-b30 col-sm-b0">
          <div className="simple-article">
            <img className="rounded-image" src="/img/wide.png" style={{ height: "170px" }} alt="" />
          </div>
          <div className="empty-space col-xs-b25"></div>
          <div className="h5">Initial Time Delay System</div>
          <div className="empty-space col-xs-b20"></div>
          <div className="simple-article size-2">
            During frequent power cut-offs, an initial time delay function delays the output by four to six seconds to keep your connected device safe.
          </div>
        </div>
        <div className="col-sm-6">
          <div className="simple-article">
            <img className="rounded-image" src="/img/LED.png" style={{ height: "170px" }} alt="" />
          </div>
          <div className="empty-space col-xs-b25"></div>
          <div className="h5">LED Indicators</div>
          <div className="empty-space col-xs-b20"></div>
          <div className="simple-article size-2">
            This voltage stabilizer’s convenient graphic LED indicators situated in the front of the cabinet can show you the status of the input and output voltage.
          </div>
        </div>
      </div>
      <div className="empty-space col-xs-b35 col-md-b70"></div>
    </div>
  );
};

export default ProductDescription;
