import React, { useState } from "react";
import "./FAQ.css";

function FAQ() {
  const faqs = [
    {
      question: "How can I pay my maintenance bill?",
      answer:
        "Go to the Payment page, enter your details, choose a payment method, and click Pay Now.",
    },
    {
      question: "Which payment methods are available?",
      answer:
        "You can pay using UPI, Credit Card, Debit Card, Net Banking, or Cash.",
    },
    {
      question: "Can I download my payment receipt?",
      answer:
        "Yes. After a successful payment, you can view and download your receipt.",
    },
    {
      question: "What happens if my payment fails?",
      answer:
        "If your payment fails, please try again or contact the society office for assistance.",
    },
    {
      question: "Can I pay maintenance for previous months?",
      answer:
        "Yes. You can pay any pending maintenance charges from the Payment page.",
    },
    {
      question: "How do I contact the society office?",
      answer:
        "Visit the Contact page to find the office address, phone number, and email.",
    },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq-container">
      <h1>Frequently Asked Questions</h1>

      {faqs.map((faq, index) => (
        <div key={index} className="faq-item">
          <div
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            <h3>{faq.question}</h3>
            <span>{openIndex === index ? "−" : "+"}</span>
          </div>

          {openIndex === index && (
            <div className="faq-answer">
              <p>{faq.answer}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default FAQ;