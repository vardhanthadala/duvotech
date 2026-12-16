import React, { useState } from "react";

interface Props {
  title: string;
  className?: string;
  children: React.ReactNode;
}

const Accordion: React.FC<Props> = ({ title, className = "", children }) => {
  const [show, setShow] = useState(false);

  return (
    <div className={`accordion mb-4 ${show ? "active" : ""} ${className}`}>
      <button
        type="button"
        className="accordion-header"
        onClick={() => setShow((prev) => !prev)}
        aria-expanded={show}
      >
        <span>{title}</span>
        <svg className="accordion-icon" viewBox="0 0 512 512">
          <path
            fill="currentColor"
            d="M505.755,123.592c-8.341-8.341-21.824-8.341-30.165,0L256.005,343.176L36.421,123.592c-8.341-8.341-21.824-8.341-30.165,0 s-8.341,21.824,0,30.165l234.667,234.667c4.16,4.16,9.621,6.251,15.083,6.251c5.462,0,10.923-2.091,15.083-6.251l234.667-234.667 C514.096,145.416,514.096,131.933,505.755,123.592z"
          />
        </svg>
      </button>
      <div className="accordion-content">{children}</div>
    </div>
  );
};

export default Accordion;
