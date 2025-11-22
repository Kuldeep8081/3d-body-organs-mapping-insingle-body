// src/components/BodyMap.jsx

import React from "react";
import bodyImg from "../assets/body.png";
import { ORGANS } from "../data/mappings";

// Approximate organ positions for THIS image (in percentages)
const organAreas = {
  [ORGANS.BRAIN]: {
    top: "16%",   // head/brain region
    left: "50%",
    width: "16%",
    height: "10%",
  },
  [ORGANS.LUNGS]: {
    top: "32%",   // covers both lungs
    left: "50%",
    width: "32%",
    height: "20%",
  },
  [ORGANS.HEART]: {
    top: "38%",   // heart in the middle of the chest
    left: "50%",
    width: "10%",
    height: "10%",
  },
  [ORGANS.LIVER]: {
    top: "49%",   // right side of upper abdomen
    left: "44%",
    width: "24%",
    height: "10%",
  },
  [ORGANS.STOMACH]: {
    top: "52%",   // left side under the ribs
    left: "56%",
    width: "14%",
    height: "9%",
  },
  [ORGANS.INTESTINE]: {
    top: "67%",   // whole intestine region
    left: "50%",
    width: "30%",
    height: "24%",
  },
};

const prettyName = {
  [ORGANS.BRAIN]: "Brain",
  [ORGANS.HEART]: "Heart",
  [ORGANS.LUNGS]: "Lungs",
  [ORGANS.LIVER]: "Liver",
  [ORGANS.STOMACH]: "Stomach",
  [ORGANS.INTESTINE]: "Intestine",
};

const BodyMap = ({ highlightedOrgans }) => {
  return (
    <section className="panel">
      <h2 className="panel-title">3D Body Map</h2>

      <div className="body-image-wrapper">
        <img src={bodyImg} alt="Human body" className="body-image" />

        {Object.entries(organAreas).map(([organId, style]) => {
          const isActive = highlightedOrgans.includes(organId);

          return (
            <div
              key={organId}
              className={
                "organ-hotspot" +
                (isActive ? " organ-hotspot-active" : " organ-hotspot-inactive")
              }
              style={style}
            >
              {isActive && (
                <span className="organ-label">{prettyName[organId]}</span>
              )}
            </div>
          );
        })}
      </div>

      <p className="legend">
        <span className="legend-box legend-highlight" /> Affected organ area
        &nbsp;&nbsp;
        <span className="legend-box legend-inactive" /> Other mapped organs
      </p>
    </section>
  );
};

export default BodyMap;
