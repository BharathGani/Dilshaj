import React from "react";
import {
  FaBullseye,
  FaEye,
  FaLightbulb,
  FaUsers,
  FaAward,
  FaHandshake,
} from "react-icons/fa";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="section-title">
        <h2>About Dilshaj Infotech</h2>
        <p>
          Delivering innovative digital solutions that empower businesses to
          grow, innovate, and succeed in today's competitive world.
        </p>
      </div>

      <div className="about-container">
        {/* Left Side */}
        <div className="about-content">
          <span className="about-tag">Who We Are</span>

          <h2>
            Your Trusted Technology Partner for Digital Transformation
          </h2>

          <p>
            Dilshaj Infotech is a leading software development company
            specializing in web applications, mobile app development, cloud
            solutions, UI/UX design, and enterprise software. We focus on
            creating secure, scalable, and innovative digital products that help
            businesses achieve long-term success.
          </p>

          <p>
            Our experienced team combines creativity with cutting-edge
            technology to deliver high-quality solutions tailored to every
            client's unique business requirements.
          </p>

          <div className="about-highlights">
            <div className="highlight-item">
              <FaUsers className="highlight-icon" />
              <span>Experienced Development Team</span>
            </div>

            <div className="highlight-item">
              <FaAward className="highlight-icon" />
              <span>Quality & Timely Delivery</span>
            </div>

            <div className="highlight-item">
              <FaHandshake className="highlight-icon" />
              <span>100% Client Satisfaction</span>
            </div>
          </div>

          <button className="about-btn">
            Discover More
          </button>
        </div>

        {/* Right Side */}
        <div className="about-cards">
          <div className="about-card">
            <FaBullseye className="about-icon" />
            <h3>Our Mission</h3>
            <p>
              To deliver innovative, reliable, and scalable technology
              solutions that help businesses grow with confidence.
            </p>
          </div>

          <div className="about-card">
            <FaEye className="about-icon" />
            <h3>Our Vision</h3>
            <p>
              To become a globally trusted IT company known for innovation,
              quality, and customer success.
            </p>
          </div>

          <div className="about-card full-width">
            <FaLightbulb className="about-icon" />
            <h3>Our Core Values</h3>
            <p>
              Innovation, Integrity, Excellence, Teamwork, Transparency, and a
              customer-first approach guide everything we do.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;