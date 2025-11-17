import React from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import "../App.css"

function SignUp() {
  return (
    <div
      style={{
        
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        color: "#fff",
        padding: "40px",
      }}
    >
      <Container style={{ maxWidth: "500px" }}>
        <h2 className="text-center mb-3 fw-bold">Create Account</h2>
        <p className="text-center text-secondary mb-4">
          Sign up to get started with HackFlow and host or join hackathons.
        </p>

        <Card
          style={{
            background: "radial-gradient(ellipse at top, #0d1b2a, #000)", 
            color:"#fff",
            borderRadius: "12px",
            padding: "30px",
            border: "1px solid #1e2a3e",
          }}
        >
          <Form>
            <Form.Group className="mb-3">
              <Form.Label>Full Name</Form.Label>
              <Form.Control
                type="text"
                style={{
                  backgroundColor: "#1a2438",
                  border: "none",
                  color: "#fff",
                }}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Email Address</Form.Label>
              <Form.Control
                type="email"
                style={{
                  backgroundColor: "#1a2438",
                  border: "none",
                  color: "#fff",
                }}
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                style={{
                  backgroundColor: "#1a2438",
                  border: "none",
                  color: "#fff",
                }}
              />
            </Form.Group>

            <Form.Group className="mb-4">
              <Form.Label>Confirm Password</Form.Label>
              <Form.Control
                type="password"
                style={{
                  backgroundColor: "#1a2438",
                  border: "none",
                  color: "#fff",
                }}
              />
            </Form.Group>

            <div className="d-grid">
              <Button variant="primary" size="lg">
                Sign Up
              </Button>
            </div>

            <p className="text-center text-muted-light mt-3 mb-0">
              Already have an account?{" "}
              <a href="/login" style={{ color: "#4a90e2", textDecoration: "none" }}>
                Log In
              </a>
            </p>
          </Form>
        </Card>
      </Container>
    </div>
  );
}

export default SignUp;
