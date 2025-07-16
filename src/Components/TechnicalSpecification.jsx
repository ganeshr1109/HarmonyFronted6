import React, { useState } from "react";
import "../TechnicalSpecification.css";

const TechnicalSpecification = () => {
  const [expandedSections, setExpandedSections] = useState([]);
  const [allExpanded, setAllExpanded] = useState(false);

  const toggleSection = (index) => {
    setExpandedSections((prev) =>
      prev.includes(index) ? prev.filter((i) => i !== index) : [...prev, index]
    );
  };

  const toggleAllSections = () => {
    if (allExpanded) {
      setExpandedSections([]);
    } else {
      setExpandedSections(sections.map((_, i) => i));
    }
    setAllExpanded(!allExpanded);
  };

  return (
    <div className="spec-wrapper">
      <button className="expand-btn" onClick={toggleAllSections}>
        {allExpanded ? "Collapse All" : "Expand All"}{" "}
        <span className="arrow">{allExpanded ? "▲" : "▼"}</span>
      </button>

      {sections.map((section, idx) => (
        <div key={idx} className="spec-section">
          <div
            className={`section-header ${
              expandedSections.includes(idx) ? "expanded" : ""
            }`}
            onClick={() => toggleSection(idx)}
          >
            {section.title}
          </div>

          {expandedSections.includes(idx) && (
            <div className="section-body">
              <div className="row">
                {section.entries.map((entry, i) => (
                  <div className="col-sm-6" key={i}>
                    <div className="entry-label">{entry.label}</div>
                    <div className="entry-value">{entry.value}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

const sections = [
  {
    title: "GENERAL",
    entries: [
      { label: "BRAND:", value: "Harmony" },
      { label: "TYPE:", value: "Low Voltage & High Voltage Protection" },
      { label: "USED FOR:", value: "Air Conditioner" },
      { label: "MODEL ID:", value: "M1" },
    ],
  },
  {
    title: "BODY",
    entries: [
      { label: "MATERIAL:", value: "ABS Cabinet" },
      { label: "DISPLAY:", value: "None" },
      { label: "INDICATOR TYPE:", value: "LED" },
      { label: "MOUNT TYPE:", value: "Wall Mount" },
    ],
  },
  {
    title: "PERFORMANCE FEATURES",
    entries: [
      { label: "SPIKE SUPPRESSOR:", value: "Yes" },
      { label: "OUTPUT VOLTAGE CORRECTION:", value: "Yes" },
      { label: "TRIP DELAY:", value: "Yes" },
      { label: "AUTOMATIC RESET:", value: "Yes" },
    ],
  },
  {
    title: "SAFETY FEATURES",
    entries: [
      { label: "UNDER VOLT PROTECTION:", value: "Yes" },
      { label: "OVER VOLT PROTECTION:", value: "Yes" },
      { label: "SURGE PROTECTION:", value: "Yes" },
      { label: "OVERLOAD PROTECTION:", value: "Yes" },
      { label: "OTHER SAFETY FEATURES:", value: "Fuse Protection" },
    ],
  },
  {
    title: "POWER FEATURES",
    entries: [
      { label: "MINIMUM INPUT POWER(V):", value: "180" },
      { label: "MAXIMUM INPUT POWER(V):", value: "270" },
      { label: "MINIMUM OUTPUT POWER(V):", value: "185" },
      { label: "MAXIMUM OUTPUT POWER(V):", value: "270" },
    ],
  },
  {
    title: "ADDITIONAL FEATURES",
    entries: [
      {
        label: "OTHER FEATURES:",
        value: "Advanced IC Technology Design, User Friendly LED Indicator",
      },
    ],
  },
  {
    title: "DIMENSIONS",
    entries: [
      { label: "W x H x D:", value: "—" },
      { label: "WEIGHT:", value: "—" },
    ],
  },
  {
    title: "WARRANTY",
    entries: [
      {
        label: "WARRANTY SUMMARY:",
        value:
          "2 Years Warranty Provided by the Manufacturer from Date of Purchase",
      },
      { label: "COVERED IN WARRANTY:", value: "Manufacturing Defects" },
      {
        label: "NOT COVERED IN WARRANTY:",
        value: "Unauthorized Installation or Mishandling",
      },
      {
        label: "WARRANTY SERVICE TYPE:",
        value: "Carry-in, Contact Harmony Customer Care",
      },
    ],
  },
];

export default TechnicalSpecification;
