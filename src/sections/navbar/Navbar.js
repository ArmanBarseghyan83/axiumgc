
import React, { useState, useEffect } from "react";
import Logo from "../../assets/logo6.PNG";
import {
  FiUser,
  FiTool,
  FiLayers,
  FiPhone,
  FiArrowRight,
} from "react-icons/fi";
import data from "./data";
import "./navbar.css";

const sectionIcons = {
  "#about": FiUser,
  "#services": FiTool,
  "#projects": FiLayers,
  "#contact": FiPhone,
};

function Navbar() {
  const [activeSection, setActiveSection] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      const navbar = document.querySelector(".axium-navbar");
      const offset = (navbar?.offsetHeight || 64) + 20;

      let currentSection = "#home";

      data.forEach((item) => {
        const section = document.querySelector(item.link);

        if (
          section &&
          section.getBoundingClientRect().top <= offset
        ) {
          currentSection = item.link;
        }
      });

      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5
      ) {
        currentSection = "#contact";
      }

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  const handleNavigation = (link) => {
    setActiveSection(link);
  };

  return (
    <nav
      className="axium-navbar"
      aria-label="Main navigation"
    >
      <div className="nav-container">

        {/* AXIUM LOGO */}
        <a
          href="#home"
          className={`nav-logo ${
            activeSection === "#home" ? "active" : ""
          }`}
          aria-label="Axium General Contracting — Home"
          onClick={() => handleNavigation("#home")}
        >
          <img
            src={Logo}
            alt="AXIUM General Contracting"
          />
        </a>

        {/* NAVIGATION LINKS */}
        <ul
          id="axium-nav-menu"
          className="nav-menu"
        >
          {data.map((item) => {
            const Icon = sectionIcons[item.link];

            return (
              <li
                key={item.id}
                className={
                  item.link === "#home"
                    ? "nav-home-item"
                    : undefined
                }
              >
                <a
                  href={item.link}
                  className={
                    activeSection === item.link
                      ? "nav-link active"
                      : "nav-link"
                  }
                  aria-current={
                    activeSection === item.link
                      ? "location"
                      : undefined
                  }
                  onClick={() =>
                    handleNavigation(item.link)
                  }
                >
                  {Icon && (
                    <Icon
                      className="nav-section-icon"
                      aria-hidden="true"
                    />
                  )}

                  <span>{item.title}</span>
                </a>
              </li>
            );
          })}
        </ul>

        {/* DESKTOP QUOTE BUTTON */}
        <a
          href="#contact"
          className="nav-quote-btn nav-desktop-quote"
          onClick={() => handleNavigation("#contact")}
        >
          Request a Quote <FiArrowRight />
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
