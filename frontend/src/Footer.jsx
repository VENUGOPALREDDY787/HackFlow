import React from "react";
import "./App.css"
import { Container, Row, Col } from "react-bootstrap";
import {
  FaDiscord,
  FaLinkedin,
  FaInstagram,
  FaXTwitter,
  FaTiktok,
} from "react-icons/fa6";

function Footer() {
  return (
    <footer className="bg-dark text-light pt-5 pb-3 mt-5">
      <Container>
        <Row className="text-center text-md-start">
          {/* Left Section */}
          <Col md={4} className="mb-4">
            <div className="d-flex align-items-center mb-3">
              <span
                className="fs-3 me-2"
                style={{ fontSize: "24px", color: "#fff" }}
              >
                
              </span>
              <h5 className="fw-bold mb-0">HackFlow</h5>
            </div>
            <p className="small text-secondary">
              Providing attendees with the workspace, tools and resources to
              make hackathon projects stand out from the crowd.
            </p>
            <div className="d-flex gap-3 fs-4 mt-3 justify-content-center justify-content-md-start">
              <FaDiscord />
              <FaLinkedin />
              <FaInstagram />
              <FaXTwitter />
              <FaTiktok />
            </div>
          </Col>

          {/* Hackathons */}
          <Col md={2} sm={6} className="mb-3">
            <h6 className="fw-bold mb-3">Hackathons</h6>
            <ul className="list-unstyled small">
              <li>Dashboard</li>
              <li>Find a Hackathon</li>
              <li>Join with Code</li>
            </ul>
          </Col>

          {/* Host */}
          <Col md={2} sm={6} className="mb-3">
            <h6 className="fw-bold mb-3">Host</h6>
            <ul className="list-unstyled small">
              <li>Your Hackathons</li>
              <li>Add a Hackathon</li>
            </ul>
          </Col>

          {/* About */}
          <Col md={2} sm={6} className="mb-3">
            <h6 className="fw-bold mb-3">About</h6>
            <ul className="list-unstyled small">
              <li>About Us</li>
              <li>Share Your Feedback</li>
            </ul>
          </Col>

          {/* Legal */}
          <Col md={2} sm={6} className="mb-3">
            <h6 className="fw-bold mb-3">Legal</h6>
            <ul className="list-unstyled small">
              <li>Privacy Policy</li>
              <li>Terms and Conditions</li>
              <li>Cookie Policy</li>
            </ul>
          </Col>
        </Row>

        <hr className="border-secondary my-4" />

        <div className="d-flex flex-column flex-md-row justify-content-between align-items-center text-secondary small">
          <div>©2025 <strong>HackaFlow</strong></div>
          <div className="mt-2 mt-md-0">
            🚀 <span className="text-light">What will you build?</span>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;
