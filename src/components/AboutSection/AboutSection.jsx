// components/AboutSection.jsx
import React from 'react';
import './AboutSection.css';

const AboutSection = () => {
  return (
    <section className="about-container">
      <div className="about-text">
        <p className="about-subtitle">About Us</p>
        <h1>
          <span className="highlight"> Divine-Gate Aluminium:</span> Quality aluminium extrusion solutions
        </h1>
        <p className="about-description">
          At Divine-Gate Aluminium, we specialize in manufacturing high-quality aluminum extrusions designed to meet the evolving
          needs of the construction and architectural industries. With cutting-edge technology and a commitment to innovation,
          we produce precision-engineered aluminum solutions that combine strength, durability, and aesthetic appeal.
        </p>
        <p className="about-description">
          We are committed to delivering excellence. Our state-of-the-art facility is equipped with advanced machinery, enabling
          us to maintain strict quality control at every stage from raw material selection to production, packaging, and shipment.
          Ensuring that our products meet and exceed customer expectations. With a focus on reliability and efficiency, we guarantee
          top-tier aluminium solutions tailored to industry needs.
        </p>
        <a className="read-more" href="#">
          Read More <span className="arrow">↗</span>
        </a>
      </div>
      <div className="about-image">
        <img src="/factory.png" alt="Aluminium extrusion facility" />
      </div>
    </section>
  );
};

export default AboutSection;
