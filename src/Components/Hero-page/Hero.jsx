import React from "react";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <div className="overlay">
        <div className="hero-content">
          <h1 className="hero-title">
            TRANSFORM YOUR <span>BODY</span>& MIND
          </h1>
          <p className="hero-para">
            Unleash your inner strength with <strong>IronFitElite</strong> -
            where passion meets power.
          </p>
          <div className="hero-btns">
            <button className="btn-primary">join Now</button>
            <button className="btn-secondary">Explore programs</button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
