import "./InnovationSection.css";
import innovationImg from "../assets/innovation-image.webp";

const InnovationSection = () => {
  return (
    <section className="innovation-section">
      <div className="innovation-container">
        
        <strong className="innovation-heading">
          Innovation without compromise
        </strong>

        <div className="innovation-image-wrapper">
          <img
            src={innovationImg}
            alt="Innovation visual"
            className="innovation-image"
          />
        </div>

        <p className="innovation-caption">
          Cutting-edge technology solutions that move your 
          business forward — securely, efficiently, and at scale.
        </p>

      </div>
    </section>
  );
};

export default InnovationSection;
