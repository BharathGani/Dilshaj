import React from "react";
import {
  FaArrowRight,
  FaPlayCircle,
  FaLaptopCode,
  FaMobileAlt,
  FaCloud,
  FaShieldAlt,
} from "react-icons/fa";

const Hero = () => {
  return (
    <section className="hero" id="home">
      <div className="hero-content">

        <span className="hero-badge">
          🚀 Empowering Businesses with Technology
        </span>

        <h1>
          Build Your Digital Future with
          <span> Dilshaj Infotech</span>
        </h1>

        <p>
          We create high-quality websites, mobile applications, cloud
          solutions, and enterprise software that help businesses grow
          faster and stay ahead in the digital world.
        </p>

        <div className="hero-buttons">
          <button className="primary-btn">
            Get Started <FaArrowRight />
          </button>

          <button className="secondary-btn">
            <FaPlayCircle />
            Learn More
          </button>
        </div>

        <div className="hero-stats">
          <div>
            <h2>50+</h2>
            <p>Projects</p>
          </div>

          <div>
            <h2>30+</h2>
            <p>Clients</p>
          </div>

          <div>
            <h2>5+</h2>
            <p>Years Experience</p>
          </div>

          <div>
            <h2>24/7</h2>
            <p>Support</p>
          </div>
        </div>
      </div>

      <div className="hero-image">

        <div className="hero-card">
          <FaLaptopCode className="hero-icon" />
          <h3>Web Development</h3>
          <p>Modern Responsive Websites</p>
        </div>

        <div className="hero-card">
          <FaMobileAlt className="hero-icon" />
          <h3>Mobile Apps</h3>
          <p>Android & iOS Solutions</p>
        </div>

        <div className="hero-card">
          <FaCloud className="hero-icon" />
          <h3>Cloud Services</h3>
          <p>Secure Cloud Infrastructure</p>
        </div>

        <div className="hero-card">
          <FaShieldAlt className="hero-icon" />
          <h3>Cyber Security</h3>
          <p>Protecting Your Business</p>
        </div>

      </div>
    </section>
  );
};

export default Hero;