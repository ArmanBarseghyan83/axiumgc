import React, { useState } from 'react';

import {
  FaArrowRight,
  FaShieldAlt,
  FaCheckCircle,
  FaUsers,
  FaMapMarkerAlt,
} from 'react-icons/fa';

import { Swiper, SwiperSlide } from 'swiper/react';

import {
  Navigation,
  Pagination,
  A11y,
  Keyboard,
} from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import data from './data';
import './services.css';

const Services = () => {
  const [pressedCard, setPressedCard] = useState(null);

  const clearPressedCard = () => {
    setPressedCard(null);
  };

  return (
    <section id="services">

      {/* HERO SECTION */}

      <div className="services-hero">

        <div
          className="services-hero-content"
          data-aos="fade-in"
        >

          <div className="services-label">
            OUR SERVICES
          </div>

          <h2>
            Comprehensive
            <span>Construction Services</span>
          </h2>

          <p>
            AXIUM provides residential and commercial general
            contracting services throughout Los Angeles,
            from ground-up construction to additions,
            remodeling, and custom builds.
          </p>

          <a href="#contact" className="services-quote">
            Request a Quote <FaArrowRight />
          </a>

        </div>
      </div>

      {/* SERVICES CAROUSEL */}

      <div className="services-container">

        <div
          className="services-carousel"
          data-aos="fade-up"
          data-aos-duration="700"
        >

          <Swiper
            modules={[
              Navigation,
              Pagination,
              A11y,
              Keyboard,
            ]}

            slidesPerView={1.28}
            spaceBetween={12}

            centeredSlides={true}
            centeredSlidesBounds={false}

            loop={false}
            speed={450}
            watchOverflow

            navigation

            pagination={{
              clickable: true,
              dynamicBullets: false,
            }}

            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}

            onSliderMove={clearPressedCard}
            onTouchEnd={clearPressedCard}

            breakpoints={{

              600: {
                slidesPerView: 2,
                spaceBetween: 18,
                centeredSlides: false,
              },

              1024: {
                slidesPerView: 3,
                spaceBetween: 18,
                centeredSlides: false,
              },

              1200: {
                slidesPerView: 4,
                spaceBetween: 20,
                centeredSlides: false,
              },

            }}
          >

            {data.map((item) => (

              <SwiperSlide key={item.id}>

                <article
                  className={`axium-service-card ${
                    pressedCard === item.id
                      ? 'is-pressed'
                      : ''
                  }`}

                  onTouchStart={() =>
                    setPressedCard(item.id)
                  }

                  onTouchEnd={clearPressedCard}
                  onTouchCancel={clearPressedCard}
                  onTouchMove={clearPressedCard}
                >

                  <div className="axium-service-image">

                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                    />

                  </div>

                  <div className="axium-service-details">

                    <h3>{item.title}</h3>

                    <p>{item.desc}</p>

                    <a
                      href="#contact"
                      className="services-learn-more"
                    >
                      Learn More <FaArrowRight />
                    </a>

                  </div>

                </article>

              </SwiperSlide>

            ))}

          </Swiper>

        </div>

        {/* BOTTOM FEATURES */}

        <div
          className="services-features"
          data-aos="fade-in"
        >

          <div className="services-feature">
            <FaShieldAlt />

            <div>
              <h4>Safety & Integrity</h4>
              <p>Responsible construction practices</p>
            </div>
          </div>

          <div className="services-feature">
            <FaCheckCircle />

            <div>
              <h4>Quality Workmanship</h4>
              <p>Built to code and built to last</p>
            </div>
          </div>

          <div className="services-feature">
            <FaUsers />

            <div>
              <h4>Experienced Team</h4>
              <p>Professional project coordination</p>
            </div>
          </div>

          <div className="services-feature">
            <FaMapMarkerAlt />

            <div>
              <h4>Serving Los Angeles</h4>
              <p>Residential & commercial projects</p>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};

export default Services;