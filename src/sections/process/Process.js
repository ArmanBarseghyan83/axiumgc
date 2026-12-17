import React from "react";
import "./process.css";

const steps = [
  {
    title: "Initial Consultation",
    description:
      "We discuss your project goals, property, priorities, budget range, and preferred timeline to understand the scope and determine the next steps.",
  },
  {
    title: "Planning & Proposal",
    description:
      "We review site conditions and available plans, discuss applicable permits and approvals, and prepare a written proposal outlining the scope, estimated costs, and anticipated schedule.",
  },
  {
    title: "Construction",
    description:
      "We coordinate the agreed work, trades, materials, and required inspections, provide progress updates, and communicate proposed changes before proceeding.",
  },
  {
    title: "Final Walkthrough",
    description:
      "We review the completed work with you, identify any remaining items, and coordinate applicable final inspections and project closeout.",
  },
];

const Process = () => (
  <section id="process" className="axium-process" aria-labelledby="process-heading">
    <div className="process-inner">
      <header className="process-heading" data-aos="fade-up">
        <div className="process-label">Our Process</div>
        <h2 id="process-heading">
          From Planning to <span>Completion</span>
        </h2>
        <p>
          A structured approach to construction, with clear expectations
          and communication throughout each stage of your project.
        </p>
      </header>

      <ol className="process-steps">
        {steps.map((step, index) => (
          <li
            className="process-step"
            key={step.title}
            data-aos="fade-up"
            data-aos-delay={index * 80}
          >
            <span className="process-number" aria-hidden="true">
              {String(index + 1).padStart(2, "0")}
            </span>
            <div className="process-step-content">
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
