import { useState } from 'react';

import {
  FiMail,
  FiMapPin,
  FiMap,
  FiArrowRight,
  FiArrowDown,
  FiPhone,
  FiArrowUp,
} from 'react-icons/fi';

import Logo from '../../assets/logo6.PNG';
import './contact.css';

const Contact = () => {
  const currentYear = new Date().getFullYear();

  const [status, setStatus] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === 'sending') return;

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
          <div className="contact-label">CONTACT AXIUM</div>

          <h2 data-aos="fade-in">
            Let's Build
            <span>Your Project</span>
          </h2>

          <p>
            Whether you're planning new construction, an addition, a renovation,
            or a commercial improvement, let's discuss your goals, project
            requirements, and next steps.
          </p>

          <a
            href="#contact-quote-form"
            className="contact-submit contact-hero-cta"
          >
            Request a Quote <FiArrowDown aria-hidden="true" />
          </a>
        </div>

        <div className="contact-container">
          {/* LEFT SIDE - CONTACT INFORMATION */}

          <div className="contact-info">
            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiPhone aria-hidden="true" />
              </div>

              <div>
                <h3>Call Us</h3>

                <a href="tel:+18182387558">(818) 238-7558</a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiMail aria-hidden="true" />
              </div>

              <div>
                <h3>Email Us</h3>

                <a href="mailto:axiumgc@gmail.com">axiumgc@gmail.com</a>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiMapPin aria-hidden="true" />
              </div>

              <div>
                <h3>Based In</h3>
                <p>Los Angeles, California</p>
              </div>
            </div>

            <div className="contact-info-item">
              <div className="contact-info-icon">
                <FiMap aria-hidden="true" />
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

            {/* SERVICE AREA MAP */}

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
              Map shows the general service area, not an office location.
            </p>
          </div>

          {/* RIGHT SIDE - CONTACT FORM */}

          <div
            id="contact-quote-form"
            className="contact-form-card"
            data-aos="fade-up"
          >
            <h3>Tell Us About Your Project</h3>

            <p className="contact-form-description">
              Share a few details about your plans. We'll review your inquiry and
              follow up to discuss your project.
            </p>

            <form
              className="axium-contact-form"
              action="https://formspree.io/f/xdezanwy"
              method="POST"
              onSubmit={handleSubmit}
              aria-busy={status === 'sending'}
            >
              {/* FORM SETTINGS */}

              <input
                type="hidden"
                name="_subject"
                value="New AXIUM Website Quote Request"
              />

              {/* CUSTOMER NAME */}

              <div className="contact-field">
                <label htmlFor="contact-name">Full Name *</label>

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
                <label htmlFor="contact-phone">Phone Number <span>(optional)</span></label>

                <input
                  id="contact-phone"
                  type="tel"
                  name="phone"
                  placeholder="Your phone number"
                  autoComplete="tel"
                />
              </div>

              {/* EMAIL ADDRESS */}

              <div className="contact-field">
                <label htmlFor="contact-email">Email Address *</label>

                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  placeholder="Your email address"
                  autoComplete="email"
                  required
                />
              </div>

              {/* PROJECT CITY */}

              <div className="contact-field">
                <label htmlFor="contact-city">
                  Project City <span>(optional)</span>
                </label>

                <input
                  id="contact-city"
                  type="text"
                  name="Project City"
                  placeholder="e.g., Burbank"
                  maxLength="100"
                />
              </div>

              {/* PROJECT TYPE */}

              <div className="contact-field contact-field-full">
                <label htmlFor="contact-project">Project Type *</label>

                <select
                  id="contact-project"
                  name="Project Type"
                  defaultValue=""
                  required
                >
                  <option value="" disabled>
                    Select project type
                  </option>

                  <option value="New Construction">New Construction</option>

                  <option value="Home Addition">Home Addition</option>

                  <option value="ADU or JADU">ADU / JADU Construction</option>

                  <option value="Home Remodeling">Home Remodeling</option>

                  <option value="Kitchen Remodeling">Kitchen Remodeling</option>

                  <option value="Bathroom Remodeling">
                    Bathroom Remodeling
                  </option>

                  <option value="Commercial Construction">
                    Commercial Construction
                  </option>

                  <option value="Other">Other / Not Sure Yet</option>
                </select>
              </div>

              {/* PROJECT DETAILS */}

              <div className="contact-field contact-field-full">
                <label htmlFor="contact-message">Project Details *</label>

                <textarea
                  id="contact-message"
                  name="Project Details"
                  placeholder="Describe the work you have in mind, your preferred timeline, and whether you have plans or drawings."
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
                  {status === 'sending' ? 'Sending...' : 'Request a Quote'}
                  <FiArrowRight aria-hidden="true" />
                </button>

                {status === 'success' && (
                  <div className="contact-success" role="status">
                    <h4>Thank You!</h4>
                    <p>
                      We've received your inquiry. Our team will follow up to
                      discuss your project and the next steps.
                    </p>
                  </div>
                )}

                {status === 'error' && (
                  <div className="contact-error" role="alert">
                    We couldn't submit your inquiry. Please try again or email
                    us at{' '}
                    <a href="mailto:axiumgc@gmail.com">axiumgc@gmail.com</a>.
                  </div>
                )}

                <p className="contact-form-note">
                  We use the information you provide to respond to your project
                  inquiry. Please do not include sensitive personal information.{' '}
                  <a href="./privacy.html">Privacy Policy</a>.
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* WEBSITE FOOTER */}

      <footer className="contact-footer" aria-label="Site footer">
        <div className="contact-footer-inner">
          <div className="contact-footer-grid">
            <div className="contact-footer-brand">
              <a href="#home" className="contact-footer-logo">
                <img src={Logo} alt="AXIUM General Contracting" />
              </a>
              <p>
                Residential and commercial construction, with a focus on
                careful planning, quality workmanship, and clear communication.
              </p>
            </div>

            <nav className="contact-footer-nav" aria-label="Footer navigation">
              <h3>Explore AXIUM</h3>
              <ul className="contact-footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About Us</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#process">Our Process</a></li>
                <li><a href="#projects">Project Gallery</a></li>
                <li><a href="#testimonials">What Sets Us Apart</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </nav>

            <div className="contact-footer-connect">
              <h3>Get in Touch</h3>
              <ul className="contact-footer-contact">
                <li>
                  <FiPhone aria-hidden="true" />
                  <a href="tel:+18182387558">(818) 238-7558</a>
                </li>
                <li>
                  <FiMail aria-hidden="true" />
                  <a href="mailto:axiumgc@gmail.com">axiumgc@gmail.com</a>
                </li>
                <li>
                  <FiMapPin aria-hidden="true" />
                  <span>Greater Los Angeles, CA</span>
                </li>
              </ul>
              <a href="#contact-quote-form" className="contact-footer-quote">
                Request a Quote <FiArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="contact-footer-bottom">
            <p>© {currentYear} AXIUM General Contracting. All rights reserved.</p>
            <div className="contact-footer-legal">
              <a href="./privacy.html">Privacy Policy</a>
              <a href="#home" className="contact-footer-top">
                Back to Top <FiArrowUp aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </section>
  );
};

export default Contact;
