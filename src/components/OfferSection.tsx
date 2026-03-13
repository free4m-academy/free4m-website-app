import FadeIn from "./FadeIn";
import React from "react";

function BookIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 18 18">
      <defs>
        <linearGradient id="grad-book" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f62681" />
          <stop offset="70%" stopColor="#240952" />
          <stop offset="100%" stopColor="#4b0082" />
        </linearGradient>
      </defs>
      <g fill="url(#grad-book)">
        <path d="M2.3,2.6v1.5v0.6v8.6c0,0.2,0.1,0.3,0.3,0.3c2.1,0,3.8,0.4,5.3,1.2c0.3,0.1,0.5,0.3,0.8,0.5v-0.5v-0.3v-10V3.8C6.9,2.7,5,2.3,2.6,2.3C2.4,2.3,2.3,2.4,2.3,2.6z" />
        <path d="M15.7,13.3V4.7V4.1V2.6c0-0.2-0.1-0.3-0.3-0.3c-2.4,0-4.4,0.5-6.1,1.6v0.7v10v0.3v0.5c0.3-0.2,0.5-0.3,0.8-0.5c1.5-0.8,3.2-1.2,5.3-1.2C15.6,13.6,15.7,13.4,15.7,13.3z" />
        <path d="M2.3,14.5c-0.5,0-1-0.4-1-1v-9V3.9h-1C0.1,3.9,0,4,0,4.2v11.3c0,0.2,0.1,0.3,0.3,0.3h7.4c-0.4-0.3-0.9-0.5-1.4-0.6C5.1,14.7,3.8,14.5,2.3,14.5z" />
        <path d="M17.7,3.9h-1v0.6v9c0,0.5-0.4,1-1,1c-1.5,0-2.9,0.2-4.1,0.6c-0.5,0.2-0.9,0.4-1.4,0.6h7.4c0.2,0,0.3-0.1,0.3-0.3V4.2C18,4,17.9,3.9,17.7,3.9z" />
      </g>
    </svg>
  );
}

function CommunityIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 48 32">
      <defs>
        <linearGradient id="grad-community" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f62681" />
          <stop offset="70%" stopColor="#240952" />
          <stop offset="100%" stopColor="#4b0082" />
        </linearGradient>
      </defs>
      <g fill="url(#grad-community)">
        <path d="M39,15H37a8.95691,8.95691,0,0,0-3.65912.78235A13.97324,13.97324,0,0,1,39,27h9V24A9,9,0,0,0,39,15Z" />
        <path d="M14.65912,15.78235A8.95691,8.95691,0,0,0,11,15H9a9,9,0,0,0-9,9v3H9A13.97324,13.97324,0,0,1,14.65912,15.78235Z" />
        <path d="M25,16H23A11,11,0,0,0,12,27v5H36V27A11,11,0,0,0,25,16Z" />
        <circle cx="24" cy="7" r="7" />
        <circle cx="10" cy="8" r="5" />
        <circle cx="38" cy="8" r="5" />
      </g>
    </svg>
  );
}

function BriefcaseIcon() {
  return (
    <svg width="40" height="40" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="grad-case" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#f62681" />
          <stop offset="70%" stopColor="#240952" />
          <stop offset="100%" stopColor="#4b0082" />
        </linearGradient>
      </defs>
      <path
        fill="url(#grad-case)"
        d="M10 2h4a2 2 0 0 1 2 2v2h4v14H4V6h4V4a2 2 0 0 1 2-2zm2 2h-2v2h4V4h-2z"
      />
    </svg>
  );
}

const cards = [
  {
    icon: <BookIcon />,
    iconClass: "icon-book",
    title: "Personalized Study Support",
    description:
      "One-on-one and small-group guidance through full-stack web development."
  },
  {
    icon: <CommunityIcon />,
    iconClass: "icon-chat",
    title: "Inclusive Online Community",
    description:
      "A welcoming Discord server where you can ask questions and connect with others."
  },
  {
    icon: <BriefcaseIcon />,
    iconClass: "icon-briefcase",
    title: "Career Coaching & Job Search Help",
    description:
      "Get support with résumés, portfolios, LinkedIn, interviews, and realistic job paths."
  }
];

export default function OfferSection() {
  return (
    <FadeIn id="about" className="offer-section">
      <h2 className="section-title">What We Offer</h2>
      <div className="offer-grid">
        {cards.map(card => (
          <div key={card.title} className="offer-card">
            <div className={`icon-box ${card.iconClass}`}>{card.icon}</div>
            <h3 className="offer-title">{card.title}</h3>
            <p>{card.description}</p>
          </div>
        ))}
      </div>
    </FadeIn>
  );
}
