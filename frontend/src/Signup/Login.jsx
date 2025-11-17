import React from "react";
import { Container, Form, Button, Card } from "react-bootstrap";

function Login() {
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
        <h2 className="text-center mb-3 fw-bold">Welcome Back</h2>
        <p className="text-center text-secondary mb-4">
          Log in to continue to HackFlow and manage your hackathons.
        </p>

        <Card
          style={{
            backgroundColor: "radial-gradient(ellipse at top, #0d1b2a, #000)",
            color: "#fff",
            borderRadius: "12px",
            padding: "30px",
            border: "1px solid #1e2a3e",
          }}
        >
          <Form>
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

            <Form.Group className="mb-4">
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

            <div className="d-flex justify-content-between mb-4">
              <Form.Check
                type="checkbox"
                label="Remember me"
                style={{ color: "#fff" }}
              />
              <a href="/forgot-password" style={{ color: "#4a90e2", textDecoration: "none" }}>
                Forgot Password?
              </a>
            </div>

            <div className="d-grid">
              <Button variant="primary" size="lg">
                Log In
              </Button>
            </div>

            <p className="text-center text-muted-light mt-3 mb-0">
              Don’t have an account?{" "}
              <a href="/signup" style={{ color: "#4a90e2", textDecoration: "none" }}>
                Sign Up
              </a>
            </p>
          </Form>
        </Card>
      </Container>
    </div>
  );
}

export default Login;
