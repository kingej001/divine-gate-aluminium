import React from "react";
import "./HeroSection.css";

// ⬇️  Replace with the true path to the background shot of the aluminium profiles


const HeroSection = () => {
  return (
   <section
  className="hero"
  style={{ backgroundImage: `url(/alumin-bg.png)` }}  // No import needed
  role="banner"
>

      {/* Dark overlay sits under the text */}
      <span className="hero__shade" aria-hidden="true" />

      <div className="hero__content">
        <h1 className="hero__title">
        Builder’s Choice.
          <br />
       Right Quality, Right Thickness, <br/> Tested Trusted.
        </h1>

        <div className="hero__actions">
          <a className="btn btn--ghost" href="#contact">
            Contact us&nbsp;<span className="arrow">↗</span>
          </a>

          <a className="btn btn--primary" href="#manufacturing">
            Explore Our Manufacturing
          </a>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
