import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "../App.css";

function HostHackathon() {
  return (
    <section className="host-section d-flex align-items-center text-center text-light">
      <Container>
        <Row className="justify-content-center">
          <Col md={8}>
            <h1 className="fw-bold mb-3">Hey venu,</h1>
            <h2 className="fw-semibold mb-4">Time to create your collaboration.</h2>
            <Button className="create-btn px-4 py-2">Join a hackathon</Button>
          </Col>
        </Row>
      </Container>
    </section>
  );
}

export default HostHackathon;
