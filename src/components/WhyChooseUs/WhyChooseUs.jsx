import React from "react";
import {
  FaUserCog,
  FaCogs,
  FaLightbulb,
  FaTruckMoving,
  FaHandshake,
  FaShieldAlt,
} from "react-icons/fa";
import "./WhyChooseUs.css";

const FEATURES = [
  {
    icon: <FaUserCog />,
    title: "Professional Team",
    text:
      "A professional team brings technical expertise, operational efficiency, and customer focus, all of which are vital for success in the aluminium extrusion industry.",
  },
  {
    icon: <FaCogs />,
    title: "Customization Excellence",
    text:
      "Whether you need standard profiles or custom designs, our flexible manufacturing capabilities cater to a wide range of industries and applications.",
  },
  {
    icon: <FaLightbulb />,
    title: "Innovative Solutions",
    text:
      "We are at the forefront of technological advancements, continuously innovating to provide the most efficient and cost-effective extrusion solutions for your business.",
  },
  {
    icon: <FaTruckMoving />,
    title: "On-Time Delivery",
    text:
      "With our efficient production processes and supply-chain management, we guarantee timely delivery, helping you meet project deadlines without compromise.",
  },
  {
    icon: <FaHandshake />,
    title: "Customer-Centric Approach",
    text:
      "Your satisfaction is our priority. From project conception to delivery, we work closely with you to ensure our products meet your exact specifications and timelines.",
  },
  {
    icon: <FaShieldAlt />,
    title: "Safety is Top Priority",
    text:
      "We maintain the highest safety standards across all aspects of our operations, ensuring the protection of our employees, customers, and the environment.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="why-choose section">
      <div className="container">
        {/* breadcrumb / small caption */}
        <div className="section-cap">
          <span>Why Choose Us</span>
        </div>

        {/* main heading */}
        <h2 className="section-title">
          Why&nbsp;Choose&nbsp;
          <span className="highlight">Divine-Gate Aluminium</span>?
        </h2>

        {/* sub-text */}
        <p className="section-sub">
          With our streamlined production and distribution processes, we ensure
          timely and reliable delivery of extrusion profiles, meeting the
          highest quality standards and exceeding customer expectations.
        </p>

        {/* features grid */}
        <div className="feature-grid">
          {FEATURES.map(({ icon, title, text }) => (
            <article className="card" key={title}>
              <div className="icon-box">{icon}</div>
              <h3 className="card-title">{title}</h3>
              <p className="card-text">{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
