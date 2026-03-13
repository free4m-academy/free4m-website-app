import FadeIn from "./FadeIn";
import React from "react";

export default function JoinSection() {
  return (
    <FadeIn id="joinus" className="join-section">
      <h2 className="section-title">
        Ready to start?.. Join and introduce yourself!
      </h2>
      <a
        href="https://discord.gg/CF33MdGU4G"
        target="_blank"
        rel="noreferrer"
        className="cta-button join-bottom"
      >
        Join Academy Discord
      </a>
    </FadeIn>
  );
}
