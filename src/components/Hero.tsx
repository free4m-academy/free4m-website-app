import React from "react";

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-inner">
        <h1 className="hero-title">Learn to Code. Build Your Future.</h1>

        <p className="hero-subtitle">
          We provide inclusive, community-based support for learners from
          disadvantaged and underserved backgrounds who want to break into tech.
          Whether you're new to coding or looking to strengthen existing skills,
          we'll help you find your footing with personalized guidance,
          mentorship, and structured learning paths.
        </p>

        <p className="hero-subtitle">
          Our goal is to make technology education approachable, supportive, and
          practical — turning curiosity into capability, and capability into
          opportunity.
        </p>

        <a href="#joinus" className="cta-button">
          Join Us
        </a>
      </div>
    </section>
  );
}
