import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import {
  Autoplay,
  Navigation,
  Pagination,
  A11y,
  Keyboard,
} from "swiper/modules";

import {
  FiCheckCircle,
  FiMessageCircle,
  FiClipboard,
  FiFileText,
  FiShield,
  FiPlay,
  FiPause,
} from "react-icons/fi";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import "./testimonials.css";

const commitments = [
  {
    id: 1,
    Icon: FiCheckCircle,
    title: "Quality Workmanship",
    description:
      "We focus on careful material selection, precise construction details, and workmanship aligned with approved plans.",
  },
  {
    id: 2,
    Icon: FiMessageCircle,
    title: "Clear Communication",
    description:
      "We aim to keep clients informed about project progress, important decisions, and changes throughout construction.",
  },
  {
    id: 3,
    Icon: FiClipboard,
    title: "Professional Project Coordination",
    description:
      "We approach each project with organized planning, thoughtful scheduling, and coordination of materials and trades.",
  },
  {
    id: 4,
    Icon: FiFileText,
    title: "Integrity & Transparency",
    description:
      "We emphasize clear expectations, transparent proposals, and written communication about changes to the agreed scope.",
  },
  {
    id: 5,
    Icon: FiShield,
    title: "Safety & Responsibility",
    description:
      "We prioritize responsible site practices, respect for your property, and attention to applicable construction requirements.",
  },
];

const Testimonials = () => {
  const swiperRef = useRef(null);

  const [reduceMotion] = useState(
    () =>
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches
  );

  const [isPaused, setIsPaused] = useState(reduceMotion);

  const toggleAutoplay = () => {
    const swiper = swiperRef.current;

    if (!swiper || swiper.destroyed || !swiper.autoplay) {
      return;
    }

    if (isPaused) {
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
    }

    setIsPaused(!isPaused);
  };

  return (
    <section
      id="testimonials"
      className="axium-testimonials"
      aria-labelledby="axium-approach-heading"
    >
      {/* SECTION HEADING */}

      <div
        className="testimonials-heading"
        data-aos="fade-up"
      >
        <div className="testimonials-label">
          The AXIUM Approach
        </div>

        <h2 id="axium-approach-heading">
          What Sets Us <span>Apart</span>
        </h2>

        <p>
          Our commitment to quality, integrity, and thoughtful
          project management guides our approach to every project.
        </p>
      </div>

      {/* CAROUSEL */}

      <div
        className="testimonials-slider"
        data-aos="fade-in"
      >
        <Swiper
          modules={[
            Autoplay,
            Navigation,
            Pagination,
            A11y,
            Keyboard,
          ]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          slidesPerView={1}
          spaceBetween={16}
          centeredSlides={true}
          loop={true}
          speed={reduceMotion ? 0 : 700}
          grabCursor={true}
          navigation={true}
          pagination={{
            clickable: true,
          }}
          keyboard={{
            enabled: true,
            onlyInViewport: true,
          }}
          a11y={{
            enabled: true,
          }}
          autoplay={{
            enabled: !reduceMotion,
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
          {commitments.map(
            ({ id, Icon, title, description }) => (
              <SwiperSlide key={id}>
                <article className="approach-card">

                  {/* CARD ICON */}

                  <div
                    className="approach-icon"
                    aria-hidden="true"
                  >
                    <Icon />
                  </div>

                  {/* CARD TITLE */}

                  <h3>{title}</h3>

                  <div
                    className="approach-accent"
                    aria-hidden="true"
                  />

                  {/* CARD DESCRIPTION */}

                  <p>{description}</p>

                </article>
              </SwiperSlide>
            )
          )}
        </Swiper>
      </div>

      {/* PLAY / PAUSE CONTROL */}

      <button
        type="button"
        className="testimonials-toggle"
        onClick={toggleAutoplay}
      >
        {isPaused ? (
          <FiPlay aria-hidden="true" />
        ) : (
          <FiPause aria-hidden="true" />
        )}

        {isPaused ? "Play slideshow" : "Pause slideshow"}
      </button>
    </section>
  );
};

export default Testimonials;