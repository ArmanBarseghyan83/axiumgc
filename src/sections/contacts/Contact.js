import { useState } from 'react';

import {
  FiMail,
  FiMapPin,
  FiMap,
  FiArrowRight,
  FiArrowDown,
  FiPhone,
} from 'react-icons/fi';

import './contact.css';

const Contact = () => {
  const currentYear = new Date().getFullYear();

  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    const form = e.currentTarget;
    setStatus('sending');

    try {
      const response = await fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contact">

      {/* HERO AND CONTACT INFORMATION */}

      <div className="contact-main">
        <div className="contact-hero">
          <div className="contact-label">
            CONTACT AXIUM
          </div>

          <h2 data-aos="fade-in">
            Let's Build
            <span>Your Project</span>
          </h2>

          <p>
            Have a project in mind? Reach out for a consultation and a detailed
            quote. We work with homeowners, property owners, and businesses
            throughout Los Angeles.
          </p>

          {/* SCROLL TO QUOTE FORM BUTTON */}

          <a
            href="#contact-quote-form"
            className="contact-submit"
            style={{
              marginTop: '1.5rem',
              textDecoration: 'none',
            }}
          >
            Request a Quote
            <FiArrowDown aria-hidden="true" />
          </a>
        </div>

        <div className="contact-container">

          {/* CONTACT INFORMATION */}

          <div className="contact-info">

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiPhone />
              </div>

              <div>
                <h3>Call Us</h3>

                <a href="tel:+18182387558">
                  (818) 238-7558
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiMail />
              </div>

              <div>
                <h3>Email Us</h3>

                <a href="mailto:axiumgc@gmail.com">
                  axiumgc@gmail.com
                </a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiMapPin />
              </div>

              <div>
                <h3>Based In</h3>
                <p>Los Angeles, California</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiMap />
              </div>

              <div>
                <h3>Service Area</h3>

                <p>
                  Serving Greater Los Angeles, including the San Fernando
                  Valley, Hollywood, Glendale, Burbank, Pasadena, Santa Monica,
                  and surrounding communities.
                </p>
              </div>
            </div>

            {/* INTERACTIVE SERVICE AREA MAP */}

            <div className="contact-map">
              <iframe
                title="AXIUM Los Angeles County Service Area"
                src="https://maps.google.com/maps?ll=34.145,-118.385&z=9&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
            </div>

            <p className="contact-map-caption">
              Proudly serving Greater Los Angeles and surrounding communities.
            </p>
          </div>

          {/* CONTACT FORM */}

          <div
            id="contact-quote-form"
            className="contact-form-card"
            data-aos="fade-left"
            style={{ scrollMarginTop: '100px' }}
          >
            <h3>Send Us a Message</h3>

            <p className="contact-form-description">
              Tell us about your project and we'll be in touch.
            </p>

            <form
              className="axium-contact-form"
              action="https://formspree.io/f/xdezanwy"
              method="POST"
              onSubmit={handleSubmit}
            >

              {/* FORM SETTINGS */}

              <input
                type="hidden"
                name="_subject"
                value="New AXIUM Website Quote Request"
              />

              {/* CUSTOMER NAME */}

              <div className="contact-field">
                <label htmlFor="contact-name">
                  Full Name *
                </label>

                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  placeholder="Your full name"
                  autoComplete="name"
                  required
                />
              </div>

              {/* PHONE NUMBER */}

              <div className="contact-field">
                <label htmlFor="contact-phone">
                  Phone Number *
                </label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="(818) 000-0000"
                  autoComplete="tel"
                  required
                />
              </div>

              {/* EMAIL ADDRESS */}

              <div className="contact-field">
                <label htmlFor="contact-email">
                  Email Address *
                </label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  autoComplete="email"
                  required
                />
              </div>

              {/* PROJECT TYPE */}

              <div className="contact-field">
                <label htmlFor="contact-project">
                  Project Type *
                </label>

                <select
                  id="contact-project"
                  name="Project Type"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select project type
                  </option>

                  <option value="New Construction">
                    New Construction
                  </option>

                  <option value="Home Addition">
                    Home Addition
                  </option>

                  <option value="ADU or JADU">
                    ADU / JADU Construction
                  </option>

                  <option value="Home Remodeling">
                    Home Remodeling
                  </option>

                  <option value="Kitchen Remodeling">
                    Kitchen Remodeling
                  </option>

                  <option value="Bathroom Remodeling">
                    Bathroom Remodeling
                  </option>

                  <option value="Commercial Construction">
                    Commercial Construction
                  </option>

                  <option value="Other">
                    Other
                  </option>
                </select>
              </div>

              {/* PROJECT DETAILS */}

              <div className="contact-field contact-field-full">
                <label htmlFor="contact-message">
                  Project Details *
                </label>

                <textarea
                  id="contact-message"
                  name="Project Details"
                  placeholder="Tell us about your project, location, timeline, and what you are looking to build..."
                  rows="5"
                  maxLength="5000"
                  required
                />
              </div>

              {/* SUBMIT BUTTON */}

              <div className="contact-field-full">
                <button
                  type="submit"
                  className="contact-submit"
                  disabled={status === 'sending'}
                >
                  {status === 'sending'
                    ? 'Sending...'
                    : 'Request a Quote'}

                  <FiArrowRight />
                </button>

                {status === 'success' && (
                  <div className="contact-success" role="status">
                    <h4>Thank You!</h4>

                    <p>
                      Your request has been successfully submitted. Our team
                      will be in touch with you shortly.
                    </p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="contact-error" role="alert">
                    Something went wrong. Please try again or email us at
                    axiumgc@gmail.com.
                  </div>
                )}

                <p className="contact-form-note">
                  Your information will be used to respond to your project
                  inquiry.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* WEBSITE FOOTER */}

      <footer className="contact-footer">
        <p>
          © {currentYear} AXIUM General Contracting. All rights reserved.
        </p>

        <a href="#home">Back to Top ↑</a>
      </footer>
    </section>
  );
};

export default Contact;