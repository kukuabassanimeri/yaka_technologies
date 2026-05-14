import { Routes, Route, NavLink } from "react-router-dom";
import { Collapse } from "bootstrap";
import Home from "../pages/Home";
import Contact from "../pages/Contact";
import Portfolio from "../pages/Portfolio";
import Services from "../pages/Services";
import About from "../pages/About";
import Gallery from "../pages/Gallery";
import "./Navbar.css";
import Testimonials from "../pages/Testimonials";
import Pricing from "../pages/Pricing";

const Navbar = () => {
  //* Manually close the navbar when clicked
  const closeNavbar = () => {
    const navbar = document.getElementById("navbarNav");

    if (navbar.classList.contains("show")) {
      new Collapse(navbar).toggle();
    }
  };

  return (
    <>
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg bg-white shadow-sm py-1 sticky-top"
        style={{ borderBlockEnd: "2px solid #00b050 " }}
      >
        <div className="container">
          {/* Logo */}
          <NavLink className="navbar-brand d-flex align-items-center" to="/">
            <img
              src="/yaka_logo.png"
              alt="Yaka Logo"
              style={{
                width: "70px",
                height: "70px",
                objectFit: "contain",
              }}
            />
          </NavLink>

          {/* Hamburger Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Nav Links */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <NavLink
                  className="nav-link fw-semibold"
                  to="/"
                  onClick={closeNavbar}
                >
                  Home
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link fw-semibold"
                  to="/about"
                  onClick={closeNavbar}
                >
                  About
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link fw-semibold"
                  to="/services"
                  onClick={closeNavbar}
                >
                  Services
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link fw-semibold"
                  to="/portfolio"
                  onClick={closeNavbar}
                >
                  Portfolio
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link fw-semibold"
                  to="/gallery"
                  onClick={closeNavbar}
                >
                  Gallery
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link fw-semibold"
                  to="/testimonials"
                  onClick={closeNavbar}
                >
                  Testimonials
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link fw-semibold"
                  to="/pricing"
                  onClick={closeNavbar}
                >
                  Pricing
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink
                  className="nav-link fw-semibold"
                  to="/contact"
                  onClick={closeNavbar}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/services" element={<Services />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/gallery" element={<Testimonials />} />
        <Route path="/gallery" element={<Pricing />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </>
  );
};

export default Navbar;
