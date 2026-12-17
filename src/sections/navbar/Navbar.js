import React, { useState, useEffect, useRef, useCallback } from "react";
import Logo from "../../assets/logo6.PNG";
import { FiUser, FiTool, FiLayers, FiPhone, FiArrowRight } from "react-icons/fi";
import data from "./data";
import "./navbar.css";

const sectionIcons = {
  "#about": FiUser,
  "#services": FiTool,
  "#projects": FiLayers,
  "#contact": FiPhone,
};

const MOBILE_QUERY = "(max-width: 1024px)";

function isMobileNavigation() {
  return window.matchMedia(MOBILE_QUERY).matches;
}

// Keep the same scroll-spy rules for manual scrolling and desktop.
function getCurrentSection() {
  const navbar = document.querySelector(".axium-navbar");
  const offset = (navbar?.offsetHeight || 64) + 20;
  let currentSection = "#home";

  data.forEach((item) => {
    const section = document.querySelector(item.link);

    if (section && section.getBoundingClientRect().top <= offset) {
      currentSection = item.link;
    }
  });

  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 5
  ) {
    currentSection = "#contact";
  }

  return currentSection;
}

function Navbar() {
  const [activeSection, setActiveSection] = useState("#home");
  const mobileDestination = useRef(null);
  const settleTimer = useRef(null);

  // Resume normal scroll-spy tracking after scrolling has settled.
  const finishNavigation = useCallback(() => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = null;
    mobileDestination.current = null;
    setActiveSection(getCurrentSection());
  }, []);

  const scheduleFinish = useCallback((delay) => {
    window.clearTimeout(settleTimer.current);
    settleTimer.current = window.setTimeout(finishNavigation, delay);
  }, [finishNavigation]);

  useEffect(() => {
    const handleScroll = () => {
      if (mobileDestination.current && isMobileNavigation()) {
        // A navigation tap selects its destination immediately.
        // Do not highlight sections passed during the smooth scroll.
        scheduleFinish(250);
        return;
      }

      finishNavigation();
    };

    const handleResize = () => {
      if (!isMobileNavigation()) {
        finishNavigation();
      } else {
        handleScroll();
      }
    };

    // Manual scrolling cancels the temporary destination lock.
    const handleManualScroll = () => {
      if (mobileDestination.current) {
        finishNavigation();
      }
    };

    const handleKeyDown = (event) => {
      if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) {
        handleManualScroll();
      }
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    window.addEventListener("wheel", handleManualScroll, { passive: true });
    window.addEventListener("touchmove", handleManualScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("wheel", handleManualScroll);
      window.removeEventListener("touchmove", handleManualScroll);
      window.removeEventListener("keydown", handleKeyDown);
      window.clearTimeout(settleTimer.current);
      settleTimer.current = null;
      mobileDestination.current = null;
    };
  }, [finishNavigation, scheduleFinish]);

  const handleNavigation = (event, link) => {
    // Preserve normal browser behavior for modified clicks.
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
      return;
    }

    if (isMobileNavigation() && document.querySelector(link)) {
      mobileDestination.current = link;
      // Fallback for clicks that don't trigger scroll events.
      scheduleFinish(700);
    } else {
      window.clearTimeout(settleTimer.current);
      settleTimer.current = null;
      mobileDestination.current = null;
    }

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
          className={`nav-logo ${activeSection === "#home" ? "active" : ""}`}
          aria-label="Axium General Contracting — Home"
          onClick={(event) => handleNavigation(event, "#home")}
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
            <li key={item.id} className={item.link === "#home" ? "nav-home-item" : undefined}>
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
                onClick={(event) => handleNavigation(event, item.link)}
              >
                {Icon && <Icon className="nav-section-icon" aria-hidden="true" />}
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
          onClick={(event) => handleNavigation(event, "#contact")}
        >
          Request a Quote <FiArrowRight />
        </a>

      </div>
    </nav>
  );
}

export default Navbar;
