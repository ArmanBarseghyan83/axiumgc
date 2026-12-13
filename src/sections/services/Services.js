import React, { useState, useEffect, useRef } from 'react';

import {
  FaArrowRight,
  FaShieldAlt,
  FaCheckCircle,
  FaUsers,
  FaMapMarkerAlt,
} from 'react-icons/fa';

import { FiX, FiCheckCircle } from 'react-icons/fi';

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


/* ========================================
   DETAILED SERVICE DESCRIPTIONS
======================================== */

const serviceDetails = {
  1: {
    introduction:
      'Build your vision from the ground up with comprehensive construction services for residential and commercial properties throughout Greater Los Angeles.',

    description:
      'New construction involves transforming an undeveloped site or existing property into a complete, functional building. From initial site preparation and structural construction to interior finishes, each phase requires careful planning, coordination, and attention to applicable building standards.',

    features: [
      'Custom residential construction',
      'Ground-up commercial construction',
      'Site preparation and excavation',
      'Concrete foundations and structural framing',
      'Roofing and exterior construction',
      'Electrical, plumbing, and mechanical coordination',
      'Interior construction and finishing',
      'Building permit and inspection coordination',
    ],

    note:
      'Every project is different. Construction requirements, permits, and timelines depend on the property, approved plans, and local building regulations.',
  },

  2: {
    introduction:
      'Transform your existing home into a more comfortable, functional, and thoughtfully designed living space.',

    description:
      'Whether you need additional square footage, an updated kitchen, or a complete home renovation, remodeling and addition projects can improve the functionality of your property. Structural modifications and changes to existing building systems are coordinated according to the approved project scope.',

    features: [
      'Residential room additions',
      'Kitchen remodeling and renovations',
      'Bathroom remodeling and upgrades',
      'Complete home renovations',
      'Interior layout modifications',
      'Structural alterations and improvements',
      'Flooring, cabinetry, and interior finishes',
      'Building permit and inspection coordination',
    ],

    note:
      'Depending on the scope of work, additions and remodeling may require structural engineering, updated building plans, and approval from the local building department.',
  },

  3: {
    introduction:
      'Unlock the potential of your property with additional living space designed for extended family, independent living, or potential rental income.',

    description:
      'An Accessory Dwelling Unit (ADU) is a secondary residence with independent living facilities, including space for sleeping, cooking, and sanitation. ADUs can be detached, attached, or created by converting eligible existing spaces. A Junior Accessory Dwelling Unit (JADU) is contained within a single-family residence and has a maximum interior living area of 500 square feet.',

    features: [
      'Detached backyard ADU construction',
      'Attached accessory dwelling units',
      'Existing garage conversions',
      'Junior Accessory Dwelling Units (JADUs)',
      'Kitchen and bathroom construction',
      'Utility connections and building systems',
      'Property and construction feasibility coordination',
      'Permit and inspection coordination',
    ],

    note:
      'ADU and JADU requirements vary depending on the property, applicable California regulations, and local jurisdiction. Project feasibility should be evaluated before construction begins.',
  },

  4: {
    introduction:
      'Create a professional, functional commercial environment tailored to your business operations and the needs of your customers.',

    description:
      'Commercial tenant improvements involve adapting an existing commercial space to suit a new or existing business. Projects may include interior renovations, layout changes, building system upgrades, and accessibility improvements based on the intended use of the property.',

    features: [
      'Office construction and renovations',
      'Retail store build-outs',
      'Commercial interior improvements',
      'Interior partitions and space reconfiguration',
      'Lighting and electrical coordination',
      'Plumbing and mechanical coordination',
      'Accessibility and applicable code improvements',
      'Permit and inspection coordination',
    ],

    note:
      'Commercial improvements may require building permits, occupancy review, and compliance with applicable accessibility and fire safety requirements.',
  },
};


/* ========================================
   SERVICE FEATURES
======================================== */

const companyFeatures = [
  {
    id: 1,
    icon: FaShieldAlt,
    title: 'Safety & Integrity',
    description: 'Responsible construction practices',
  },
  {
    id: 2,
    icon: FaCheckCircle,
    title: 'Quality Workmanship',
    description: 'Built to code and built to last',
  },
  {
    id: 3,
    icon: FaUsers,
    title: 'Experienced Team',
    description: 'Professional project coordination',
  },
  {
    id: 4,
    icon: FaMapMarkerAlt,
    title: 'Serving Los Angeles',
    description: 'Residential & commercial projects',
  },
];


const Services = () => {
  const [selectedService, setSelectedService] =
    useState(null);

  const modalRef = useRef(null);
  const modalScrollRef = useRef(null);

  const details = selectedService
    ? serviceDetails[selectedService.id]
    : null;


  /* OPEN SERVICE MODAL */

  useEffect(() => {
    const modal = modalRef.current;

    if (selectedService && modal && !modal.open) {
      modal.showModal();

      if (modalScrollRef.current) {
        modalScrollRef.current.scrollTop = 0;
      }
    }
  }, [selectedService]);


  const openService = (service) => {
    setSelectedService(service);
  };


  /* CLOSE SERVICE MODAL */

  const closeService = () => {
    if (modalRef.current?.open) {
      modalRef.current.close();
    }
  };


  /* CLOSE WHEN CLICKING OUTSIDE */

  const handleOutsideClick = (event) => {
    if (event.target === event.currentTarget) {
      closeService();
    }
  };


  return (
    <section id="services">

      {/* ========================================
          SERVICES HERO
      ======================================== */}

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
            AXIUM provides residential and commercial
            general contracting services throughout
            Los Angeles, from ground-up construction
            to additions, remodeling, and custom builds.
          </p>

          <a
            href="#contact"
            className="services-quote"
          >
            Request a Quote
            <FaArrowRight />
          </a>
        </div>

      </div>


      {/* ========================================
          SERVICES CAROUSEL
      ======================================== */}

      <div className="services-container">

        <div className="services-carousel">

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
            }}
            keyboard={{
              enabled: true,
              onlyInViewport: true,
            }}
            breakpoints={{
              600: {
                slidesPerView: 2,
                spaceBetween: 16,
                centeredSlides: false,
              },
              1024: {
                slidesPerView: 4,
                spaceBetween: 20,
                centeredSlides: false,
              },
            }}
          >

            {data.map((item) => (

              <SwiperSlide key={item.id}>

                <article className="axium-service-card">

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

                    <button
                      type="button"
                      className="services-learn-more"
                      aria-haspopup="dialog"
                      onClick={() => openService(item)}
                    >
                      Learn More
                      <FaArrowRight aria-hidden="true" />
                    </button>

                  </div>

                </article>

              </SwiperSlide>

            ))}

          </Swiper>

        </div>


        {/* ========================================
            COMPANY FEATURES
        ======================================== */}

        <div
          className="services-features"
          data-aos="fade-in"
        >

          {companyFeatures.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                className="services-feature"
                key={feature.id}
              >
                <Icon aria-hidden="true" />

                <div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                </div>
              </div>
            );
          })}

        </div>

      </div>


      {/* ========================================
          SERVICE DETAILS MODAL
      ======================================== */}

      <dialog
        ref={modalRef}
        className="services-modal"
        aria-labelledby="service-modal-title"
        onClick={handleOutsideClick}
        onClose={() => setSelectedService(null)}
      >

        {selectedService && details && (

          <div className="services-modal-panel">

            {/* CLOSE BUTTON */}

            <button
              type="button"
              className="services-modal-close"
              aria-label="Close service details"
              onClick={closeService}
            >
              <FiX />
            </button>


            {/* SCROLLABLE MODAL CONTENT */}

            <div
              className="services-modal-scroll"
              ref={modalScrollRef}
            >

              <div className="services-modal-image">

                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                />

              </div>

              <div className="services-modal-content">

                <div className="services-modal-label">
                  AXIUM GENERAL CONTRACTING
                </div>

                <h2 id="service-modal-title">
                  {selectedService.title}
                </h2>

                <p className="services-modal-intro">
                  {details.introduction}
                </p>

                <p className="services-modal-description">
                  {details.description}
                </p>


                {/* SERVICE CHECKLIST */}

                <div className="services-modal-scope">

                  <h3>Scope of Services</h3>

                  <ul className="services-modal-checklist">

                    {details.features.map((feature) => (

                      <li key={feature}>

                        <FiCheckCircle aria-hidden="true" />

                        <span>{feature}</span>

                      </li>

                    ))}

                  </ul>

                </div>

                <div className="services-modal-note">

                  <p>{details.note}</p>

                </div>

              </div>

            </div>


            {/* MODAL FOOTER */}

            <div className="services-modal-footer">

              <button
                type="button"
                className="services-modal-back"
                onClick={closeService}
              >
                Close
              </button>

              <a
                href="#contact-form"
                className="services-modal-quote"
                onClick={closeService}
              >
                Request a Quote
                <FaArrowRight aria-hidden="true" />
              </a>

            </div>

          </div>

        )}

      </dialog>

    </section>
  );
};

export default Services;