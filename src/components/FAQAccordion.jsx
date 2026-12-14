import React, { useState } from 'react';

// Requirement 5 & 6: Reusable component managing toggle state with useState
export const FAQAccordion = ({ faqs = [] }) => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  if (!faqs || faqs.length === 0) return null;

  return (
    <div id="faq-accordion-list">
      {faqs.map((faq, index) => {
        const isOpen = openIndex === index;
        return (
          <div key={faq.id || index} className={`faq-item ${isOpen ? 'open' : ''}`}>
            <div
              className="faq-header"
              onClick={() => toggleFAQ(index)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggleFAQ(index);
                }
              }}
            >
              <span>{faq.question}</span>
              <i className={`fas fa-chevron-${isOpen ? 'up' : 'down'}`}></i>
            </div>
            {isOpen && (
              <div className="faq-body">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
