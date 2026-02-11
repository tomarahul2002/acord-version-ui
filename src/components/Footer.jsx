import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* About */}
        <div className="footer-col">
          <h3>About Us</h3>
          <p>123 Demo Street</p>
          <p>New York, NY 12345</p>
        </div>

        {/* Contact */}
        <div className="footer-col">
          <h3>Contact Us</h3>
          <p>email@example.com</p>
          <p>(555) 555-5555</p>
        </div>

        {/* Follow */}
        <div className="footer-col">
          <h3>Follow Us</h3>
          <a href="#">Instagram</a>
          <a href="#">X (Formerly Twitter)</a>
          <a href="#">Pinterest</a>
        </div>

        {/* Newsletter */}
        <div className="footer-col newsletter">
          <h3>Newsletter</h3>
          <p>
            Join our mailing list to receive the latest insights,
            research, and product updates directly to your inbox.
          </p>

          <div className="newsletter-form">
            <input type="email" placeholder="Email Address" />
            <button>Sign Up</button>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
