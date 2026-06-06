import React from "react";

function HeroSection() {
  return (
    <section className="hero">
      <div className="hero-content">
        <h1>Build Your Future With Technology</h1>

        <p>
          Learn Web Development, Java, React, Spring Boot,
          and build real-world projects to grow your career.
        </p>

        <button>Explore More</button>
      </div>

      <div className="hero-image">
        <img
          src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3"
          alt="Technology"
        />
      </div>
    </section>
  );
}

export default HeroSection;