import "./Navbar.css";
import logo from "../assets/acordly+combined+logo.webp";

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="logo-box">
          <img src={logo} alt="acordly logo" />
        </div>

        <ul className="nav-links">
          <li>About</li>
          <li>Platform</li>
          <li>Pricing</li>
          <li>ACORD®</li>
        </ul>
      </div>

      <button className="contact-btn">GET IN TOUCH</button>
    </nav>
  );
};

export default Navbar;
