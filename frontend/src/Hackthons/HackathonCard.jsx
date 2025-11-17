import React from "react";
import { Card } from "react-bootstrap";
import { FaUsers } from "react-icons/fa6";

function HackathonCard({ image, title, description, tag, tickets, type }) {
  return (
    <Card className="bg-dark text-light border-0 rounded-4 shadow-sm" style={{ width: "22rem" }}>
      <div className="position-relative">
        <Card.Img
          variant="top"
          src={image}
          alt={title}
          className="rounded-top-4"
          style={{
    height: "100px",         
    objectFit: "cover",       
    borderTopLeftRadius: "10px",
    borderTopRightRadius: "10px"
  }}
        />
        <span
          className="position-absolute top-0 end-0 bg-light text-dark px-2 py-1 m-2 rounded-pill small fw-semibold"
        >
          {tag}
        </span>
      </div>
      <Card.Body style={{
    height: "200px"}}>
        <Card.Title className="fw-bold">{title}</Card.Title>
        <Card.Text className="text-secondary">{description}</Card.Text>
        <p className="mb-1 small">{tickets} {tag === "OPEN" ? "tickets available" : "interested users"}</p>
        <div className="text-secondary small d-flex align-items-center gap-1">
          <FaUsers /> {type}
        </div>
      </Card.Body>
    </Card>
  );
}

export default HackathonCard;
