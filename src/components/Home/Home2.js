import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  AiFillGithub,
  AiFillMail,
} from "react-icons/ai";
import { FaLinkedinIn, FaStackOverflow } from "react-icons/fa";
import Focus from "./Focus";

function Home2() {
  return (
    <Container fluid className="home-about-section" id="about">
      <Container>
        <div className="intro-block">
          <h1 className="project-heading">
            Why teams <strong className="primary">hire me</strong>
          </h1>
          <p className="intro-lead">
            AI writes code fast. I make sure it is code you can run in production.
          </p>
          <p className="intro-body">
            My <b className="primary">Go, AWS and Domain-Driven Design</b> experience becomes
            the guardrails: skills and specs that make the AI follow clean service boundaries
            and proven patterns, so its output reads like a senior engineer wrote it.{" "}
            <b className="primary">Security is built into CI/CD</b>, with AI-assisted review on
            every pull request and pentesting before every release.
          </p>
          <p className="intro-body">
            Distributed systems are designed to fail safely:{" "}
            <b className="primary">Kafka and message queues with retries, logging, tracing and alerting</b>{" "}
            built in from the start, with{" "}
            <b className="primary">InfluxDB for metrics and Apache Doris for analytics</b>.
          </p>
          <p className="intro-body">
            Behind that is <b className="primary">15 years of shipping production systems</b>,
            starting with embedded systems and industrial IoT. Beyond code, I lead project
            delivery, run technical interviews, and mentor new engineers through onboarding.
          </p>
        </div>
        <Focus />
        <Row>
          <Col md={12} className="home-about-social">
            <h1>FIND ME ON</h1>
            <p>
              Feel free to <span className="primary">connect </span>with me
            </p>
            <ul className="home-about-social-links">
              <li className="social-icons">
                <a
                  href="https://github.com/longntv"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillGithub />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://www.linkedin.com/in/long-ntv"
                  target="_blank"
                  rel="noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaLinkedinIn />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="https://stackoverflow.com/users/8244515/long-ntv"
                  style={{ color: "white" }}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="icon-colour  home-social-icons"
                >
                  <FaStackOverflow />
                </a>
              </li>
              <li className="social-icons">
                <a
                  href="mailto:longntv@gmail.com"
                  className="icon-colour  home-social-icons"
                >
                  <AiFillMail />
                </a>
              </li>
            </ul>
          </Col>
        </Row>
      </Container>
    </Container>
  );
}
export default Home2;
