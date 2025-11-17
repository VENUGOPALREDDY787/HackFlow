import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import HackathonCard from "./HackathonCard";
import { FaFire } from "react-icons/fa6";
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';


function FeaturedHackathons() {
  return (
    <section className="py-5 text-light">
      <Container>
        
       <div className="d-flex justify-content-center align-items-center mb-5">
  <FaFire className="text-warning me-2 fs-4" />
  <h4 className="fw-bold mb-0">Featured Hackathons</h4>
</div>

        {/* ✅ All cards inside Row */}
        <Row className="g-4 justify-content-center">
          <Col md="auto">
            <HackathonCard
              image={img1}
              title="Gator Hack IV"
              description="Code Beyond Dimensions"
              tag="OPEN"
              tickets="112"
              type="In-Person"
            />
          </Col>

          <Col md="auto">
            <HackathonCard
              image={img2}
              title="HuddleHive's WIT Hackathon #5"
              description="Join us for our fifth Women In Tech Hackathon!"
              tag="UPCOMING"
              tickets="57"
              type="In-Person"
            />
          </Col>

          <Col md="auto">
            <HackathonCard
              image={img3}
              title="HackathonParty Launch Event"
              description="Host your own hackathon with us and get access to top tools."
              tag="UPCOMING"
              tickets="90"
              type="Online"
            />
          </Col>
        </Row>

        {/* ✅ This goes after Row */}
        <div className="text-center mt-4">
          <Button variant="dark" className="border border-secondary px-4">
            See All Hackathons →
          </Button>
        </div>
      </Container>
    </section>
  );
}

export default FeaturedHackathons;
