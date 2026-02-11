import "./Features.css";
import img1 from "../assets/feature1.webp";
import img2 from "../assets/feature2.webp";
import img3 from "../assets/feature3.webp";

const Features = () => {
  return (
    <section className="features">
      <div className="feature-card">
        <img src={img1} alt="AI Infrastructure" />
        <h3>AI Infrastructure</h3>
        <p>
        Lorem ipsum dolor sit amet, consectetur 
        adipiscing elit, sed do eiusmod tempor 
        incididunt ut labore et dolore magna 
        aliqua. Ut enim ad minim veniam, quis 
        nostrud exercitation ullamco laboris nisi ut 
        aliquip ex ea commodo consequat.
        </p>
        <p>
            Duis aute irure dolor in 
            reprehenderit in voluptate velit esse cillum dolore eu fugiat 
            nulla pariatur. Excepteur sint occaecat 
            cupidatat non proident, sunt in culpa qui 
            officia deserunt mollit anim id est laborum.
        </p>
        <a href="#">Learn more</a>
      </div>

      <div className="feature-card">
        <img src={img2} alt="User Agnostic" />
        <h3>User Agnostic</h3>
        <p>
            Lorem ipsum dolor sit amet, consectetur 
            adipiscing elit, sed do eiusmod tempor 
            incididunt ut labore et dolore magna 
            aliqua. Ut enim ad minim veniam, quis 
            nostrud exercitation ullamco laboris nisi ut 
            aliquip ex ea commodo consequat. 
        </p>
        <p>
            Duis aute irure dolor in reprehenderit in 
            voluptate velit esse cillum dolore eu fugiat 
            nulla pariatur. Excepteur sint occaecat 
            cupidatat non proident, sunt in culpa qui 
            officia deserunt mollit anim id est laborum.
        </p>
        <a href="#">Explore use cases</a>
      </div>

      <div className="feature-card">
        <img src={img3} alt="Transparent Pricing" />
        <h3>Transparent Pricing</h3>
        <p>
            Lorem ipsum dolor sit amet, consectetur 
            adipiscing elit, sed do eiusmod tempor 
            incididunt ut labore et dolore magna 
            aliqua. Ut enim ad minim veniam, quis 
            nostrud exercitation ullamco laboris nisi ut 
            aliquip ex ea commodo consequat.         
        </p>
        <p>
            Duis aute irure dolor in reprehenderit in 
            voluptate velit esse cillum dolore eu fugiat 
            nulla pariatur. Excepteur sint occaecat 
            cupidatat non proident, sunt in culpa qui 
            officia deserunt mollit anim id est laborum.
        </p>
        <a href="#">View options</a>
      </div>
    </section>
  );
};

export default Features;
