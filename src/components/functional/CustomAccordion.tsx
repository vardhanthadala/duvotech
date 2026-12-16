import React, { useState } from "react";
import { markdownify } from "@/lib/utils/textConverter";

interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSectionData {
  title: string;
  content: string;
  faqs: FaqItem[];
}

interface Props {
  faqs: FaqSectionData;
  variant?: "default" | "minimal";
}

const CustomAccordion: React.FC<Props> = ({ faqs, variant = "default" }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(
    variant === "minimal" ? null : 0
  );

  if (variant === "minimal") {
    return (
      <section className="section bg-light">
        <div className="container">
          <h2
            className="text-center pb-10 lg:pb-12"
            data-aos="fade-up-sm"
            dangerouslySetInnerHTML={{ __html: markdownify(faqs.title) }}
          />

          <div className="max-w-2xl mx-auto space-y-3">
            {faqs.faqs.map((item, idx) => {
              const isOpen = activeIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-xl overflow-hidden transition-shadow"
                  data-aos="fade-up-sm"
                  data-aos-delay={idx * 40}
                >
                  <button
                    type="button"
                    className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left cursor-pointer"
                    onClick={() => setActiveIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="text-base font-medium text-text-dark">
                      {item.question}
                    </span>
                    <span
                      className={`w-9 h-9 rounded-full bg-light flex items-center justify-center shrink-0 text-text-dark transition-transform duration-200 ${
                        isOpen ? "rotate-45" : ""
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 14 14"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          d="M7 1V13M1 7H13"
                          stroke="currentColor"
                          strokeWidth="1.6"
                          strokeLinecap="round"
                        />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="px-6 pb-5 pt-0 text-sm text-text leading-relaxed">
                        <p dangerouslySetInnerHTML={{ __html: item.answer }} />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="section pb-0">
      <div className="container">
        <div className="mb-10">
          <h2
            className="text-center pb-4"
            data-aos="fade-up-sm"
            dangerouslySetInnerHTML={{ __html: markdownify(faqs.title) }}
          />
          <p
            className="max-w-xl mx-auto text-center"
            data-aos="fade-up-sm"
            dangerouslySetInnerHTML={{ __html: markdownify(faqs.content) }}
          />
        </div>

        <div className="row justify-center">
          <div className="lg:col-8 space-y-5">
            {faqs.faqs.map((item, idx) => (
              <div
                key={idx}
                data-aos="fade-up-sm"
                data-aos-delay={idx * 50}
              >
                <div className={`accordion ${activeIndex === idx ? "active" : ""}`}>
                  <button
                    type="button"
                    className="accordion-header"
                    onClick={() => setActiveIndex(activeIndex === idx ? null : idx)}
                    aria-expanded={activeIndex === idx}
                  >
                    <div className="bg-secondary/15 w-10 h-10 rounded-full flex justify-center items-center shrink-0">
                      <p className="text-secondary font-bold text-lg">{idx + 1}</p>
                    </div>
                    <span>{item.question}</span>
                  </button>
                  <div className="accordion-content">
                    <p dangerouslySetInnerHTML={{ __html: item.answer }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CustomAccordion;
