import React from "react";
import {
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
  FaTwitter,
  FaGithub,
  FaArrowUp,
} from "react-icons/fa";

const Footer = () => {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="footer">

      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-box">
          <h2>
            Dilshaj <span>Infotech</span>
          </h2>

          <p>
            We build modern websites, mobile applications,
            cloud solutions, and enterprise software that help
            businesses grow in the digital world.
          </p>

          <div className="social-icons">
            <a href="#">
              <FaFacebookF />
            </a>

            <a href="#">
              <FaLinkedinIn />
            </a>

            <a href="#">
              <FaInstagram />
            </a>

            <a href="#">
              <FaTwitter />
            </a>

            <a href="#">
              <FaGithub />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-box">
          <h3>Our Services</h3>

          <ul>
            <li>Web Development</li>
            <li>Mobile Apps</li>
            <li>UI / UX Design</li>
            <li>Cloud Solutions</li>
            <li>Digital Marketing</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-box">
          <h3>Contact Info</h3>

          <p>📍 Hyderabad, Telangana</p>

          <p>📞 +91 98765 43210</p>

          <p>📧 info@dilshajinfotech.com</p>

          <button
            className="top-btn"
            onClick={scrollToTop}
          >
            <FaArrowUp />
            Back to Top
          </button>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 <span>Dilshaj Infotech</span>. All Rights Reserved.
        </p>
      </div>

    </footer>
  );
};

export default Footer;