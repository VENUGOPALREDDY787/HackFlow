import React from "react";
import { Container, Button, Form, InputGroup } from "react-bootstrap";
import { FaSearch } from "react-icons/fa";
import bI from "../assets/bg.png"

function Hero() {
  return (
    <section
  className="text-center text-light py-5"
  style={{
    backgroundImage: `linear-gradient(rgba(0,0,0,0.7), rgba(22,31,46,0.8)),  url(${bI})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    borderRadius: "20px",
    margin: "40px auto",
    marginTop: "100px",
    maxWidth: "1100px",
    border: "1px solid rgba(255,255,255,0.2)",
    boxShadow: "0 0 20px rgba(255,255,255,0.1)",
  }}
>
      <Container className="">
        <h1 className="fw-bold display-4 mb-3">Let's collaborate and build.</h1>

        {/* Subtitle */}
        <p className="mb-5 mt-5 text-secondary fs-5">
          Welcome to <span className="text-info fw-semibold">HackFlow</span>, your next-gen hackathon collaboration platform.
        </p>

        {/* Search Bar */}
        <Container className="mb-5 " style={{ maxWidth: "700px" }}>
  <InputGroup className="mb-3">
    <Form.Control
      placeholder="Search Hackathons and people"
      aria-label="Search input"
      aria-describedby="basic-addon2"
      style={{
        backgroundColor: "transparent",    // transparent input
        color: "#fff",                      // white text
        border: "1px solid rgba(255,255,255,0.3)", // subtle border
      }}
    />
    <InputGroup.Text
      id="basic-addon2"
      style={{
        backgroundColor: "rgba(255,255,255,0.1)", // semi-transparent button
        color: "#fff",
        border: "1px solid rgba(255,255,255,0.3)",
        cursor: "pointer"
      }}
    >
      <i className="fa-solid fa-magnifying-glass"></i> Search
    </InputGroup.Text>
  </InputGroup>
</Container>


        {/* Buttons */}
        <div className="d-flex flex-wrap justify-content-center gap-3 mb-3">
          <Button variant="outline-warning" className="px-4 py-2 fw-semibold">
            🚀 Hackathons
          </Button>
          <Button variant="outline-info" className="px-4 py-2 fw-semibold">
            🏆 Projects
          </Button>
          <Button variant="outline-primary" className="px-4 py-2 fw-semibold">
            📰 Blog
          </Button>
          <Button variant="outline-light" className="px-4 py-2 fw-semibold">
            💻 Code
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default Hero;
