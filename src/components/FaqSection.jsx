import { useState } from "react";
import "./FaqSection.css";

const faqData = [
  {
    question: "What services do you offer?",
    answer:
      "We offer a range of solutions designed to meet your needs—whether you're just getting started or scaling something bigger. Everything is tailored to help you move forward with clarity and confidence.",
  },
  {
    question: "How do I get started?",
    answer:
      "Getting started is simple. Reach out to us through our contact form and we’ll schedule a discovery call to understand your needs.",
  },
  {
    question: "What makes you different?",
    answer:
      "We combine a thoughtful, human-centered approach with clear communication and reliable results. It’s not just what we do—it’s how we do it that sets us apart.",
  },
  {
    question: "How can I contact you?",
    answer:
      "You can reach us anytime via our contact page or email. We aim to respond quickly—usually within one business day.",
  },
  {
    question: "What’s your pricing model?",
    answer:
      "We offer flexible pricing based on project type and complexity. After an initial conversation, we’ll provide a transparent quote with no hidden costs.",
  },
  {
    question: "What’s it like to work with you?",
    answer:
      "Collaborative, honest, and straightforward. We're here to guide the process, bring ideas to the table, and keep things moving.",
  },
];

const FaqSection = () => {
  const [activeIndex, setActiveIndex] = useState(null); // ✅ All closed by default

  const toggleFaq = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">
        <div className="faq-left">
          <h2>What is acordly.ai?</h2>
        </div>

        <div className="faq-right">
              {/* TOP DESCRIPTION TEXT */}
                <p className="faq-description">
                    We are a technology consultancy focused on bridging the gap between visionary ideas and production-ready solutions. 
                    Our mission is simple: turn complex digital challenges into streamlined experiences that give clients a competitive edge.
                </p>

                <div className="faq-divider"></div>
          {faqData.map((item, index) => (
            <div
              key={index}
              className={`faq-item ${
                activeIndex === index ? "active" : ""
              }`}
            >
              <div
                className="faq-question"
                onClick={() => toggleFaq(index)}
              >
                <h4>{item.question}</h4>
                <span className="icon">
                  {activeIndex === index ? "—" : "+"}
                </span>
              </div>

              {activeIndex === index && (
                <p className="faq-answer">{item.answer}</p>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;
