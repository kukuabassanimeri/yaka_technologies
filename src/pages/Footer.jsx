import "./Footer.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-solid-svg-icons";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="footer-container">
        <p className="footer-text fs-6">
          © {year} Yaka Technologies. All rights reserved.
        </p>

        <p className="footer-credit fs-6">
          Built with <FontAwesomeIcon icon={faHeart} className="footer-icon" /> {" "}
          by Abass
        </p>
      </div>
    </footer>
  );
};

export default Footer;
