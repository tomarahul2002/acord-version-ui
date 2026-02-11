import "./QuoteSection.css";
import quoteImg from "../assets/quote-image.webp";

const QuoteSection = () => {
  return (
    <section className="quote-section">
      <div className="quote-left">
        <img src={quoteImg} alt="Abstract metallic design" />
      </div>

      <div className="quote-right">
        <blockquote>
          <p className="quote-text">
            “Getting to underwriting shouldn’t require retyping the same data
            five times in a row...”
          </p>
        </blockquote>

        <div className="quote-author">
          <p className="author-name">— Michelle Smith</p>
          <p className="author-title">
            Acordly Co-Founder & CIO
          </p>
        </div>
      </div>
    </section>
  );
};

export default QuoteSection;
