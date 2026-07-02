import React from "react";
import {
  FaLaptopCode,
  FaMobileAlt,
  FaCloud,
  FaPaintBrush,
  FaBullhorn,
  FaDatabase,
} from "react-icons/fa";

const Services = () => {
  const services = [
    {
      icon: <FaLaptopCode />,
      title: "Web Development",
      description:
        "Modern, responsive and high-performance websites built using the latest technologies.",
    },
    {
      icon: <FaMobileAlt />,
      title: "App Development",
      description:
        "Custom Android and iOS applications designed for speed, performance, and user experience.",
    },
    {
      icon: <FaCloud />,
      title: "Cloud Solutions",
      description:
        "Scalable cloud infrastructure and deployment services for growing businesses.",
    },
    {
      icon: <FaPaintBrush />,
      title: "UI / UX Design",
      description:
        "Creative, user-friendly, and visually appealing designs that improve customer engagement.",
    },
    {
      icon: <FaDatabase />,
      title: "Database Management",
      description:
        "Secure database design, optimization, backup, and maintenance for enterprise applications.",
    },
    {
      icon: <FaBullhorn />,
      title: "Digital Marketing",
      description:
        "SEO, social media marketing, branding, and digital campaigns to grow your business online.",
    },
  ];

  return (
    <section className="services" id="services">
      <div className="section-title">
        <h2>Our Services</h2>
        <p>
          We provide innovative technology solutions that help businesses
          transform, grow, and succeed in the digital world.
        </p>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>

            <button className="service-btn">
              Learn More →
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;