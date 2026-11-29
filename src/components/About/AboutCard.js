import React from "react";
import Card from "react-bootstrap/Card";
import { ImPointRight } from "react-icons/im";

function AboutCard() {
  return (
    <Card className="quote-card-view">
      <Card.Body>
        <blockquote className="blockquote mb-0">
          <p>
            Hi Everyone, I am <span className="primary">Long Nguyen </span>
            from <span className="primary"> Ho Chi Minh City, Vietnam.</span>
          </p>
          <p className="adlc-callout">
            I lead my team’s move to a{" "}
            <span className="primary">secure AI-driven development lifecycle (ADLC)</span>: AI
            writes the code, security checks in CI/CD and pentests verify it, and{" "}
            <span className="primary">an engineer approves every step</span>.
          </p>
          <p>
            My <span className="primary">Go, AWS and Domain-Driven Design</span> experience is
            what keeps that AI output at production quality: it becomes the skills and specs that
            hold the AI to clean service boundaries and proven patterns, and to distributed
            systems built for failure, with{" "}
            <span className="primary">Kafka, retries, logging, tracing and alerting</span>. For
            data, I ingest metrics into <span className="primary">InfluxDB</span> and run
            analytics on <span className="primary">Apache Doris</span>. Behind it are{" "}
            <span className="primary">15 years of shipping production systems</span>, starting
            with embedded systems and industrial IoT.
          </p>
          <p>
            Beyond code, I lead project delivery, run technical interviews, and mentor new engineers
            through onboarding.
            <br />
            <br />
            Outside of work, I enjoy:
          </p>
          <ul>
            <li className="about-activity">
              <ImPointRight /> Running
            </li>
            <li className="about-activity">
              <ImPointRight /> Playing Games
            </li>
            <li className="about-activity">
              <ImPointRight /> Traveling
            </li>
          </ul>

          <p style={{ color: "rgb(155 126 172)" }}>
            "Building systems that solve real-world problems!"{" "}
          </p>
          <footer className="blockquote-footer">Long Nguyen</footer>
        </blockquote>
      </Card.Body>
    </Card>
  );
}

export default AboutCard;
