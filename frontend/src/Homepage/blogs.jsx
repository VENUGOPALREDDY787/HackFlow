import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { FaHeart } from "react-icons/fa";

const Blogs = () => {
  const blogs = [
    {
      title: "You're Probably Doing Hackathons Wrong",
      description:
        "From chasing wins to cherishing teamwork and growth: lessons from three hackathons.",
      color: "linear-gradient(135deg, #38f9d7, #43e97b)",
    },
    {
      title: "From Rainy Doubts to Hackathon Triumph",
      description:
        "How a rainy day turned into an unforgettable journey of collaboration.",
      color: "linear-gradient(135deg, #38f9d7, #43e97b)",
    },
    {
      title: "My Hackathon Journey of Growth and Connection",
      description:
        "Overcoming doubts, embracing new connections, and celebrating small wins.",
      color: "linear-gradient(135deg, #43e97b, #38f9d7)",
    },
  ];

  return (
    <div style={{ padding: "50px 0" }}>
      <Container>
        <div className="text-center mb-5 mt-5">
          <h5 className="text-light">
            <FaHeart className="me-2 text-danger" />
            Our Suggestions
          </h5>
        </div>

        <Row className="g-4">
          {blogs.map((blog, index) => (
            <Col key={index} md={4}>
              <Card className="h-100 border-0 shadow-lg rounded-4 overflow-hidden bg-dark text-light">
                <div
                  style={{
                    background: blog.color,
                    color: "#0b0c10",
                    padding: "30px 20px",
                    minHeight: "150px",
                  }}
                >
                  <h4>{blog.title}</h4>
                </div>
                <Card.Body>
                  <Card.Text className="text-muted">{blog.description}</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <div className="text-center mt-4">
                  <Button variant="dark" className="border border-secondary px-4">
                    See All Bloges →
                  </Button>
                </div>
      </Container>
    </div>
  );
};

export default Blogs;
