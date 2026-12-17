import React from 'react';

import { FiArrowRight, FiMapPin, FiCheckCircle } from 'react-icons/fi';

import './header.css';

const homeServices = [
  {
    id: 1,
    title: 'New Construction',
    description:
      'Custom homes and ground-up construction, with careful coordination at every stage.',
  },
  {
    id: 2,
    title: 'Remodeling',
    description:
      '	Thoughtful renovations that enhance the function, comfort, and character of existing spaces.',
  },
  {
    id: 3,
    title: 'Additions & ADUs',
    description:
      'Home additions and accessory dwelling units that make better use of your property.',
  },
  {
    id: 4,
    title: 'Commercial',
    description:
      'Construction and tenant improvements tailored to the needs of businesses and property owners.',
  },
];

const Header = () => {
  return (
    <header id="home">
      {/* HERO SECTION */}

      <div className="axium-home-hero">
        <div className="home-hero-inner">
          <div className="home-hero-content" data-aos="fade-in">
            <div className="home-eyebrow">
              <span />
              AXIUM GENERAL CONTRACTING
            </div>

            <h1>
              Built With Precision.
              <br />
              <span>Designed to Last.</span>
            </h1>

            <p className="home-hero-description">
              AXIUM General Contracting brings residential and commercial
              construction projects to life across Greater Los Angeles, with
              careful planning, quality craftsmanship, and clear communication
              from start to finish.
            </p>

            <div className="axium-home-buttons">
              <a href="#contact" className="home-quote-btn">
                Request a Quote
                <FiArrowRight />
              </a>

              <a href="#projects" className="home-projects-btn">
                View Projects
              </a>
            </div>

            <div className="home-hero-details">
              <span>
                <FiCheckCircle />
                Licensed General Contractor
              </span>

              <span>
                <FiMapPin />
                Greater Los Angeles
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* SERVICES PREVIEW */}

      <div className="home-services">
        <div className="home-services-inner">
          <div className="home-services-heading" data-aos="fade-up">
            <div className="home-services-label">OUR EXPERTISE</div>

            <h2>
              Your Vision.
              <span> Our Expertise.</span>
            </h2>

            <p>
              Comprehensive construction solutions tailored to your property,
              your needs, and your vision.
            </p>
          </div>

          <div className="home-services-grid">
            {homeServices.map((service, index) => (
              <article
                className="home-service-item"
                key={service.id}
                data-aos="fade-up"
                data-aos-delay={index * 150}
              >
                <FiCheckCircle
                  className="home-service-check"
                  aria-hidden="true"
                />
                <div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </div>
              </article>
            ))}
          </div>
          <div className="home-services-action">
            <a href="#services" className="home-service-link">
              Explore Our Services <FiArrowRight />
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
