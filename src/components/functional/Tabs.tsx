import React, { useState } from "react";

export interface TabItem {
  name: string;
  heading: string;
  paragraphs: string[];
}

interface Props {
  items: TabItem[];
}

const Tabs: React.FC<Props> = ({ items }) => {
  const [active, setActive] = useState(0);

  return (
    <div className="tab">
      <ul className="tab-nav" role="tablist">
        {items.map((item, idx) => (
          <li
            key={item.name}
            role="tab"
            tabIndex={active === idx ? 0 : -1}
            aria-selected={active === idx}
            className={`tab-nav-item ${active === idx ? "active" : ""}`}
            onClick={() => setActive(idx)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setActive(idx);
              }
            }}
          >
            {item.name}
          </li>
        ))}
      </ul>

      <div className="tab-content block px-5">
        {items.map((item, idx) => (
          <div
            key={item.name}
            className={`tab-content-panel ${active === idx ? "block" : "hidden"}`}
          >
            <h4>{item.heading}</h4>
            {item.paragraphs.map((p, pIdx) => (
              <p key={pIdx} className={pIdx > 0 ? "mt-4" : ""}>
                {p}
              </p>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tabs;
