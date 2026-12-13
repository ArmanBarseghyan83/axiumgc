import { useEffect, useRef, useState } from 'react';
import './about.css';


/* =====================================
   COMPANY STATISTICS
===================================== */

// const STATS_VERIFIED = false;

const STATS = [
    { value: 324, suffix: '+', label: 'Projects Completed' },
    { value: 250, suffix: '+', label: 'Satisfied Clients' },
    { value: 12, suffix: '+', label: 'Years of Experience' },
];


/* =====================================
   ANIMATED COUNTER
===================================== */

const AnimatedStat = ({ value, suffix, label }) => {

    const numberRef = useRef(null);
    const [count, setCount] = useState(0);

    useEffect(() => {

        const element = numberRef.current;

        if (!element) return;

        if (
            !window.IntersectionObserver ||
            window.matchMedia(
                '(prefers-reduced-motion: reduce)'
            ).matches
        ) {
            setCount(value);
            return;
        }

        let frame = 0;
        let started = false;

        const duration = 1400;

        const observer = new IntersectionObserver(
            ([entry]) => {

                if (!entry.isIntersecting) {

                    cancelAnimationFrame(frame);

                    started = false;
                    setCount(0);

                    return;
                }

                if (
                    entry.intersectionRatio < 0.65 ||
                    started
                ) {
                    return;
                }

                started = true;

                let start = null;

                const animate = (now) => {

                    if (!started) return;

                    if (start === null) {
                        start = now;
                    }

                    const progress = Math.min(
                        (now - start) / duration,
                        1
                    );

                    const eased =
                        1 - Math.pow(1 - progress, 2);

                    setCount(
                        Math.round(value * eased)
                    );

                    if (progress < 1) {
                        frame = requestAnimationFrame(
                            animate
                        );
                    }
                };

                frame = requestAnimationFrame(animate);
            },
            {
                root: null,
                rootMargin: '-80px 0px -16px 0px',
                threshold: [0, 0.65],
            }
        );

        observer.observe(element);

        return () => {
            observer.disconnect();
            started = false;
            cancelAnimationFrame(frame);
        };

    }, [value]);

    return (

        <div className="about-stat">

            <div
                className="about-stat-number"
                ref={numberRef}
                aria-hidden="true"
            >
                {count.toLocaleString('en-US')}
                <span>{suffix}</span>
            </div>

            <div className="about-stat-label">

                <span className="about-stat-sr">
                    {value}{suffix}{' '}
                </span>

                {label}

            </div>

        </div>

    );
};


/* =====================================
   AXIUM IN NUMBERS
===================================== */

const AboutStats = () => (

    <div className="about-stats">

        {/* ARCHITECTURAL BACKGROUND */}

        <div
            className="about-blueprint"
            aria-hidden="true"
        />


        <div className="about-stats-inner">

            <div className="about-stats-heading">

                <div className="about-label">
                    AXIUM IN NUMBERS
                </div>

            </div>


            <div className="about-stats-grid">

                {STATS.map((stat) => (

                    <AnimatedStat
                        key={stat.label}
                        {...stat}
                    />

                ))}

            </div>

        </div>

    </div>

);


/* =====================================
   ABOUT PAGE
===================================== */

const About = () => {

    return (

        <section id="about">

            {/* HERO */}

            <div className="about-hero">

                <div
                    className="about-hero-content"
                    data-aos="fade-in"
                >

                    <div className="about-label">
                        ABOUT AXIUM
                    </div>

                    <h1>
                        Who <span>We Are</span>
                    </h1>

                    <p>
                        A Los Angeles-based general contracting company
                        built on quality, integrity, and lasting results.
                    </p>

                </div>

            </div>


            {/* OUR STORY */}

            <div className="about-story">

                <div
                    className="about-story-text"
                    data-aos="fade-right"
                >

                    <div className="about-label">
                        OUR STORY
                    </div>

                    <h2>
                        Building More Than Structures
                    </h2>

                    <p>
                        AXIUM General Contracting was founded with a
                        simple goal: to deliver high-quality construction
                        services with professionalism, transparency,
                        and a commitment to our clients. Our focus is on
                        residential and commercial construction
                        throughout Los Angeles, with an emphasis on
                        craftsmanship, safety, and long-term value.
                    </p>

                </div>


                {/* COMPANY FEATURES */}

                <div
                    className="about-features"
                    data-aos="fade-left"
                >

                    <div className="about-feature">

                        <span className="about-feature-icon">
                            ✓
                        </span>

                        <div>

                            <h3>Professional Construction</h3>

                            <p>
                                Committed to high standards
                            </p>

                        </div>

                    </div>


                    <div className="about-feature">

                        <span className="about-feature-icon">
                            ✓
                        </span>

                        <div>

                            <h3>Client-Focused</h3>

                            <p>
                                Clear communication and reliable service
                            </p>

                        </div>

                    </div>


                    <div className="about-feature">

                        <span className="about-feature-icon">
                            ✓
                        </span>

                        <div>

                            <h3>Quality-Driven</h3>

                            <p>
                                Built to code, built to last
                            </p>

                        </div>

                    </div>

                </div>

            </div>


            {/* ANIMATED STATISTICS */}

            <AboutStats />


            {/* OUR TEAM AND VALUES */}

            <div className="about-team">

                <div
                    className="about-team-text"
                    data-aos="fade-right"
                >

                    <div className="about-label">
                        OUR TEAM
                    </div>

                    <h2>
                        Experienced. Reliable. Hands-On.
                    </h2>

                    <p>
                        Our approach combines hands-on construction,
                        attention to detail, and a commitment to
                        delivering projects that meet high standards.
                    </p>

                </div>


                <div
                    className="about-values"
                    data-aos="fade-in"
                >

                    <div className="about-label">
                        OUR VALUES
                    </div>

                    <ul>

                        <li>Integrity in every project</li>

                        <li>Quality workmanship</li>

                        <li>Strong client relationships</li>

                    </ul>

                </div>

            </div>

        </section>

    );
};

export default About;