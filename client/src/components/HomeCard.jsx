import React from "react";
import { Link } from "react-router-dom";

function HomeCard({ image, title, subtitle, link }) {
  return (
    <div className="col-md-4 mb-4">
      <Link to={link} className="text-decoration-none">

        <div className="card shadow-lg border-0 rounded-4 p-4 home-card">

          <div className="d-flex align-items-center">

            <img
              src={image}
              alt={title}
              style={{
                width: "100px",
                height: "100px",
                objectFit: "contain"
              }}
            />

            <div className="ms-4">
              <h4 className="text-primary mb-2">{title}</h4>
              <p className="text-dark mb-0">{subtitle}</p>
            </div>

          </div>

        </div>

      </Link>
    </div>
  );
}

export default HomeCard;