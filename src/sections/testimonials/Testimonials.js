import React, { useRef, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination, A11y } from 'swiper/modules';

import { FaStar, FaQuoteLeft } from 'react-icons/fa';
import { FiPause, FiPlay } from 'react-icons/fi';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import './testimonials.css';

const testimonials = [
  {
    id: 1,
    name: 'Michael R.',
    initials: 'MR',
    location: 'Sherman Oaks, CA',
    project: 'Home Remodeling',
    review:
      'Excellent communication and attention to detail throughout the entire remodeling process. The team was professional and reliable.',
    rating: 5,
  },
  {
    id: 2,
    name: 'Sarah M.',
    initials: 'SM',
    location: 'Glendale, CA',
    project: 'Kitchen Renovation',
    review:
      'Professional, reliable, and dedicated to quality. The entire process was smooth from start to finish.',
    rating: 5,
  },
  {
    id: 3,
    name: 'David L.',
    initials: 'DL',
    location: 'Los Angeles, CA',
    project: 'Residential Construction',
    review:
      "The team demonstrated exceptional craftsmanship and professionalism. We couldn't be happier with the results.",
    rating: 5,
  },
  {
    id: 4,
    name: 'Jessica A.',
    initials: 'JA',
    location: 'Pasadena, CA',
    project: 'ADU Construction',
    review:
      'A wonderful experience from the initial consultation to the final walkthrough. Everything was handled with care.',
    rating: 5,
  },
  {
    id: 5,
    name: 'Robert K.',
    initials: 'RK',
    location: 'Burbank, CA',
    project: 'Home Addition',
    review:
      'Great attention to detail, clear communication, and quality workmanship throughout the project.',
    rating: 5,
  },
];

const Testimonials = () => {
  const swiperRef = useRef(null);

  const [isPaused, setIsPaused] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed) return;

    if (isPaused) {
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
    }

    setIsPaused(!isPaused);
  };

  return (
    <section id="testimonials" className="axium-testimonials">
      {/* SECTION HEADING */}

      <div className="testimonials-heading" data-aos="fade-up">
        <div className="testimonials-label">Testimonials</div>

        <h2>
          What Our <span>Clients Say</span>
        </h2>

        <p>
          Quality craftsmanship. Trusted relationships. Built on a commitment to
          excellence.
        </p>
      </div>

      {/* TESTIMONIAL CAROUSEL */}

      <div className="testimonials-slider" data-aos="fade-in">
        <Swiper
          modules={[Autoplay, Navigation, Pagination, A11y]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={1}
          spaceBetween={20}
          centeredSlides={true}
          loop={true}
          speed={700}
          grabCursor={true}
          navigation={true}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            enabled: !isPaused,
            delay: 2700,
            disableOnInteraction: false,
            pauseOnMouseEnter: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 1.5,
              spaceBetween: 20,
            },
            900: {
              slidesPerView: 2.2,
              spaceBetween: 24,
            },
            1200: {
              slidesPerView: 3,
              spaceBetween: 24,
            },
          }}
          className="testimonials-swiper"
        >
          {testimonials.map((item) => (
            <SwiperSlide key={item.id}>
              <article className="testimonial-card">
                {/* CARD TOP */}

                <div className="testimonial-top">
                  <FaQuoteLeft
                    className="testimonial-quote"
                    aria-hidden="true"
                  />

                  <div
                    className="testimonial-stars"
                    aria-label={`${item.rating} out of 5 stars`}
                  >
                    {Array.from({ length: item.rating }, (_, index) => (
                      <FaStar key={index} aria-hidden="true" />
                    ))}
                  </div>
                </div>

                {/* REVIEW TEXT */}

                <blockquote className="testimonial-review">
                  {item.review}
                </blockquote>

                {/* DIVIDER */}

                <div className="testimonial-divider" />

                {/* CLIENT INFORMATION */}

                <div className="testimonial-client">
                  <div className="testimonial-avatar" aria-hidden="true">
                    {item.initials}
                  </div>

                  <div className="testimonial-client-info">
                    <h3>{item.name}</h3>

                    <p>{item.location}</p>

                    <span className="testimonial-project">{item.project}</span>
                  </div>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* SLIDESHOW CONTROL */}

      <button
        type="button"
        className="testimonials-toggle"
        onClick={toggleAutoplay}
      >
        {isPaused ? <FiPlay /> : <FiPause />}

        {isPaused ? 'Play slideshow' : 'Pause slideshow'}
      </button>
    </section>
  );
};

export default Testimonials;
