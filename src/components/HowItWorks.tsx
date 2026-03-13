import FadeIn from "./FadeIn";
import React from "react";

const steps = [
  {
    number: 1,
    title: "Join the Academy Discord Server",
    description:
      "Start by joining our free community space for updates, resources, and support."
  },
  {
    number: 2,
    title: "Set up a One-on-One Onboarding Meeting",
    description:
      "We'll assess your skills and map out a personalized learning path."
  },
  {
    number: 3,
    title: "Learn with Support",
    description:
      "Work through tutorials, classes, or bootcamps while getting regular help."
  },
  {
    number: 4,
    title: "Prepare for Real Jobs",
    description:
      "Build projects, showcase your work, and search for flexible online tech jobs."
  }
];

export default function HowItWorks() {
  return (
    <FadeIn id="howitworks" className="how-section">
      <h2 className="section-title">How It Works</h2>
      <div className="steps">
        {steps.map(step => (
          <div key={step.number} className="step-card">
            <div className="step-number">{step.number}</div>
            <h3>{step.title}</h3>
            <br />
            <p>{step.description}</p>
          </div>
        ))}
      </div>
    </FadeIn>
  );
}
