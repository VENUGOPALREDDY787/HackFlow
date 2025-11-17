import React from 'react';
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="container p-5 mb-5 text-center">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h1 className="mt-5 display-4">404 Not Found</h1>
          <p className="lead mb-4">Sorry, the page you are looking for does not exist.</p>
          <Link to="/">
            <button className="p-2 btn btn-primary fs-5" style={{ width: "40%", margin: "0 auto" }}>
              Go Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFound;
