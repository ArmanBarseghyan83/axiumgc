import React, { useState } from 'react';
import { FiArrowRight } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import data from './data';
import './portfolio.css';

const categories = [
  'All Examples',
  'New Construction',
  'Additions & ADUs',
  'Remodels',
  'Commercial',
];

const Portfolio = () => {
  const [activeCategory, setActiveCategory] =
    useState('All Examples');

  const [pressedCard, setPressedCard] = useState(null);
  const clearPressedCard = () => setPressedCard(null);

  const filteredProjects =
    activeCategory === 'All Examples'
      ? data
      : data.filter(
          (project) => project.category === activeCategory
        );

  return (
    <section id="projects">

      {/* PROJECTS HERO */}

      <div className="projects-hero">
        <div className="projects-hero-content" data-aos="fade-in">

          <div className="projects-label">
            PROJECT GALLERY
          </div>

          <h2>
            Project <span>Inspiration</span>
          </h2>

          <p>
            Explore construction concepts and design inspiration for
            residential and commercial spaces, from custom homes
            and remodels to ADUs and commercial improvements.
          </p>

          <div className="projects-hero-cta">

            <a
              href="#projects-gallery"
              className="projects-btn projects-btn-primary"
              onClick={() => setActiveCategory('All Examples')}
            >
              Explore Gallery <FiArrowRight />
            </a>

            <a
              href="#contact"
              className="projects-btn projects-btn-outline"
            >
              Request a Quote
            </a>

          </div>
        </div>
      </div>

      {/* PROJECTS GALLERY */}

      <div
        id="projects-gallery"
        className="projects-gallery"
      >

        {/* CATEGORY BUTTONS */}

        <div className="projects-categories" data-aos="fade-in">

          {categories.map((category) => (
            <button
              key={category}
              type="button"
              aria-pressed={activeCategory === category}
              className={`projects-category-btn ${
                activeCategory === category ? 'active' : ''
              }`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}

        </div>

        <p className="projects-gallery-note">
          Images are for inspiration only and do not
          represent completed AXIUM projects.
        </p>

        {/* PROJECT CARDS */}

        {filteredProjects.length > 0 && (
          <div className="projects-carousel" data-aos="fade-in">
            <Swiper
              key={activeCategory}
              modules={[Navigation, Pagination, A11y, Keyboard]}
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
                  spaceBetween: 16,
                  centeredSlides: false,
                },
                1024: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                  centeredSlides: false,
                },
              }}
            >
              {filteredProjects.map((project) => {
                const Icon = project.icon;

                return (
                  <SwiperSlide key={project.id}>
                    <article
                      className={`project-card ${
                        pressedCard === project.id
                          ? 'is-pressed'
                          : ''
                      }`}
                      onTouchStart={() =>
                        setPressedCard(project.id)
                      }
                      onTouchMove={clearPressedCard}
                      onTouchEnd={clearPressedCard}
                      onTouchCancel={clearPressedCard}
                    >
                      <img
                        src={project.image}
                        alt={`Illustrative example: ${project.title}`}
                        loading="lazy"
                      />

                      <div className="project-overlay">

                        <div
                          className="project-icon"
                          aria-hidden="true"
                        >
                          <Icon />
                        </div>

                        <div className="project-info">
                          <h3>{project.title}</h3>
                          <p>{project.type} · Illustration</p>
                        </div>

                      </div>
                    </article>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        )}

        {filteredProjects.length === 0 && (
          <p className="projects-empty">
            No examples available in this category.
          </p>
        )}

      </div>

    </section>
  );
};

export default Portfolio;