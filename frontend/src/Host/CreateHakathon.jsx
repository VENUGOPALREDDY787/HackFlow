import React from "react";
import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";

function CreateHakathon() {
  return (
    <div
      style={{
    
        minHeight: "100vh",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "40px",
      }}
    >
      <Container style={{ maxWidth: "800px" }}>
        <h2 className="text-center mb-3 fw-bold">Create Organization</h2>
        <p className="text-center text-secondary mb-4">
          Create a new organization to run the hackathon. The "organization" is the
          company, society, group, or individual running the hackathon.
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
          <Row className="g-4 align-items-start">
            {/* Logo Upload Section */}
            <Col md={5}>
              <div
                style={{
                  backgroundColor: "#101b2e",
                  
                  border: "2px dashed #2f4466",
                  borderRadius: "10px",
                  padding: "40px 20px",
                  textAlign: "center",
                }}
              >
                {/* <i
                  className="bi bi-cloud-upload"
                  style={{ fontSize: "40px", color: "#4a90e2" }}
                ></i> */}
                <p className="mt-3 mb-1">Drag and drop your poster here</p>
                <small className="text-muted-light d-block mb-3">
                  Image/avif, image/gif, image/jpeg, image/png
                </small>
                <Button variant="primary">Choose File</Button>
              </div>
            </Col>

            {/* Form Fields */}
            <Col md={7}>
              <Form>
                <Form.Group className="mb-3 ">
                  <Form.Label>
                    Hakathon Title <span className="text-muted-light">(50 characters)</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    style={{
                      backgroundColor: "#1a2438",
                      border: "none",
                      color: "#fff",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3 ">
                  <Form.Label>
                    Hakathon Description <span className="text-muted-light">(100 words)</span>
                  </Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    style={{
                      backgroundColor: "#1a2438",
                      border: "none",
                      color: "#fff",
                    }}
                  />
                </Form.Group>

                <Form.Group className="mb-3 ">
                  <Form.Label>
                    URL <span className="text-muted-light">(50 characters)</span>
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="https://company.com"
                    style={{
                      backgroundColor: "#1a2438",
                      border: "none",
                      color: "#fff",
                    }}
                  />
                </Form.Group>

                <Form.Group>
                  <Form.Label>Type of this hackathon?</Form.Label>
                  <div>
                    <Form.Check
                      inline
                      label="online"
                      name="type"
                      type="radio"
                      id="online"
                      style={{ color: "#fff" }}
                    />
                    <Form.Check
                      inline
                      label="offline"
                      name="type"
                      type="radio"
                      id="offline"
                      style={{ color: "#fff" }}
                    />
                  </div>
                </Form.Group>
              </Form>
            </Col>
          </Row>

          <div className="text-end mt-4">
            <Button variant="light" className="px-4">
              Next
            </Button>
          </div>
        </Card>
      </Container>
    </div>
  );
}

export default CreateHakathon;
