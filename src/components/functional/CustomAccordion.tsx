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
}

const CustomAccordion: React.FC<Props> = ({ faqs }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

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
