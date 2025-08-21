import React from 'react';
import './IndustriesSection.css';

const industries = [
  {
    title: "Aluminium Coils",
    description:
      "Aluminium coils are lightweight, corrosion-resistant, and highly versatile—perfect for roofing, cladding, insulation, and industrial applications. Their excellent strength-to-weight ratio, thermal conductivity, and easy workability make them ideal for both structural and decorative use. At Divine Gate Aluminium Products Ltd, we produce premium-grade aluminium coils with precision finishes, ensuring durability, smooth performance, and a clean, modern look for any project.",
    image: "/Aluminum.jpg",
  },
  {
    title: "Stone Coated Roofs",
    description:
      "Stone coated roofing offers the perfect blend of durability and elegance—designed to withstand harsh weather while mimicking the timeless look of traditional tiles. Lightweight, rust-resistant, and built for longevity, it provides lasting protection without compromising style. At Divine Gate Aluminium Products Ltd, we don’t just manufacture; we set the industry standard. With advanced technology, premium materials, and a dedication to craftsmanship, we deliver stone coated roofs that are not only beautiful but built to endure—trusted by homeowners and professionals across Nigeria.",
    image: "/Stone-Coated-Roofs.jpg",
  },
  {
    title: "Zincs",
    description:
      "Zinc roofing sheets are a durable and cost-effective solution for modern construction. Lightweight, corrosion-resistant, and easy to install, they offer excellent protection against harsh weather. At Divine Gate Aluminium Products Ltd, our high-quality zincs are precision-rolled for strength and longevity—ideal for residential, commercial, and industrial roofing projects.",
    image: "/zinc.jpg",
  },
  {
  title: "Pipes & Accessories",
    description:
      "At Divine-Gate Aluminium Product LTD, we provide high-quality pipes and accessories designed for durability, precision, and reliable performance in both residential and industrial applications. Our products are corrosion-resistant, easy to install, and engineered to withstand pressure and environmental stress.",
    image: "/pipes.jpg",
  },
   {
  title: "Roof Accessories",
    description:
      "At Divine-Gate Aluminium Product LTD, our premium roof accessories are designed to complement and enhance roofing systems with both function and style. From ridges to flashings, valleys, and drip edges, our accessories ensure proper sealing, water flow, and structural integrity.",
    image: "/roofaccs.jpg",
  },
  {
  title: "Water Collector",
    description:
      "At Divine-Gate Aluminium Product LTD, our water collectors are expertly designed to capture and channel rainwater efficiently, reducing water waste and protecting your building’s foundation. Ideal for both residential and commercial use, they blend functionality with clean design.",
    image: "/water-collectors.jpg",
  },
 
];

const IndustriesSection = () => {
  return (
    <section className="industries-section">
      <div className="industries-header">
        <h2>Industries We Serve</h2>
        <p>
          At Divine-Gate Aluminium, we specialize in providing high-quality aluminium extrusion solutions
          for the construction and architectural industries. Our precision-engineered profiles enhance
          durability, aesthetics, and energy efficiency, making them ideal for modern building projects.
        </p>
      </div>

      <div className="industry-cards">
        {industries.map((industry, index) => (
          <div className="industry-card" key={index}>
            <h3>{industry.title}</h3>
            <p>{industry.description}</p>
            <img src={industry.image} alt={industry.title} />
          </div>
        ))}
      </div>

      <div className="view-all">
        <a href="#" className="view-link">
          View All <span className="arrow">↗</span>
        </a>
      </div>
    </section>
  );
};

export default IndustriesSection;
