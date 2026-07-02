import React from "react";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaClock,
} from "react-icons/fa";

const Contact = () => {
  return (
    <section className="contact" id="contact">
      <div className="section-title">
        <h2>Get In Touch</h2>
        <p>
          We'd love to hear from you. Let's discuss your next project and build
          something amazing together.
        </p>
      </div>

      <div className="contact-container">
        {/* Contact Information */}
        <div className="contact-info">

          <div className="contact-card">
            <FaMapMarkerAlt className="contact-icon" />
            <div>
              <h3>Our Office</h3>
              <p>Hyderabad, Telangana, India</p>
            </div>
          </div>

          <div className="contact-card">
            <FaPhoneAlt className="contact-icon" />
            <div>
              <h3>Phone</h3>
              <p>+91 98765 43210</p>
            </div>
          </div>

          <div className="contact-card">
            <FaEnvelope className="contact-icon" />
            <div>
              <h3>Email</h3>
              <p>info@dilshajinfotech.com</p>
            </div>
          </div>

          <div className="contact-card">
            <FaClock className="contact-icon" />
            <div>
              <h3>Working Hours</h3>
              <p>Monday - Saturday</p>
              <p>9:00 AM - 6:00 PM</p>
            </div>
          </div>

        </div>

        {/* Contact Form */}
        <div className="contact-form">
          <form>

            <div className="input-group">
              <input
                type="text"
                placeholder="Your Name"
                required
              />
            </div>

            <div className="input-group">
              <input
                type="email"
                placeholder="Email Address"
                required
              />
            </div>

            <div className="input-group">
              <input
                type="text"
                placeholder="Subject"
                required
              />
            </div>

            <div className="input-group">
              <textarea
                rows="6"
                placeholder="Write your message..."
                required
              ></textarea>
            </div>

            <button type="submit" className="contact-btn">
              Send Message
            </button>
 
          </form>
          <img src="mobile.jpg" alt="" />
        </div>
      </div>
    </section>
  );
};

export default Contact;