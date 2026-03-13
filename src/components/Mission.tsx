import FadeIn from "./FadeIn";
import React from "react";

export default function Mission() {
  return (
    <FadeIn id="mission" className="mission">
      <h2 className="section-title">Our Mission</h2>

      <p className="mission-text">
        To remove barriers to technology education and open real career pathways
        for learners from disadvantaged backgrounds. We believe that talent is
        everywhere, but access is not. Far too many aspiring developers are
        excluded—not because they lack ability or motivation—but because they've
        never had the right support, mentorship, or community to help them
        succeed.
      </p>

      <p className="mission-text">
        We're here to change that. By offering free study support, tutoring, and
        career guidance, we create an environment where learners can develop
        confidence and skills at their own pace. Our approach is inclusive,
        practical, and human-centered—meeting people where they are and helping
        them move toward sustainable, fulfilling work in tech.
      </p>
    </FadeIn>
  );
}
