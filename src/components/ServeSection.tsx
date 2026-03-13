import FadeIn from "./FadeIn";
import React from "react";

export default function ServeSection() {
  return (
    <FadeIn className="serve-section">
      <h2 className="section-title">Who This Is For</h2>

      <p className="serve-text">
        We specialize in supporting learners who are often left out of
        traditional tech education:
      </p>

      <ul className="serve-list">
        <li>➜ People from low-income or disadvantaged backgrounds</li>
        <li>➜ Individuals with chronic conditions and disabilities</li>
        <li>➜ ESL learners</li>
      </ul>

      <p className="serve-footer">
        All levels are welcome—from total beginners to self-taught developers.
      </p>
    </FadeIn>
  );
}
