import React from "react";
import { Container } from "react-bootstrap";
import { MdSecurity } from "react-icons/md";
import { FaFileAlt, FaRobot, FaBug, FaUserCheck } from "react-icons/fa";

const steps = [
  { icon: FaFileAlt, title: "Spec", text: "PRP specs define what to build and how it is verified." },
  { icon: FaRobot, title: "Build", text: "Claude Code implements, guided by skills that enforce Go best practices and DDD boundaries." },
  { icon: MdSecurity, title: "Security in CI/CD", text: "AI-assisted security review and automated checks run on every pull request." },
  { icon: FaBug, title: "Pentest", text: "AI-written code is pentested before every release." },
  { icon: FaUserCheck, title: "Human approval", text: "An engineer approves every gate. The AI never ships on its own." },
];


function AdlcPipeline() {
  return (
    <Container fluid className="adlc-section">
      <Container>
        <h1 className="project-heading">
          How I ship with AI, <strong className="primary">safely</strong>
        </h1>
        <p className="adlc-lead">
          The secure AI-driven development lifecycle (ADLC) I am rolling out with my team:
        </p>
        <div className="adlc-steps">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <React.Fragment key={title}>
              {i > 0 && <div className="adlc-arrow" aria-hidden="true">→</div>}
              <div className="adlc-step">
                <div className="adlc-step-num">{i + 1}</div>
                <Icon className="adlc-step-icon" />
                <h5>{title}</h5>
                <p>{text}</p>
              </div>
            </React.Fragment>
          ))}
        </div>
        <p className="adlc-tagline">
          AI writes the code. <span className="primary">Engineers own the decisions.</span>
        </p>

      </Container>
    </Container>
  );
}

export default AdlcPipeline;
