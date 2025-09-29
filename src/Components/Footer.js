import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-3 mt-auto">
      <div className="container d-flex flex-wrap justify-content-between align-items-center">
        <div className="d-flex align-items-center">
          <Link
            to="/"
            className="me-2 text-light text-decoration-none lh-1"
            aria-label="Bootstrap"
          ></Link>
          <span className="text-light">© 2025 MyTodoList, Inc</span>
        </div>

        <ul className="nav justify-content-end list-unstyled d-flex mb-0">
          <li className="ms-3">
            <Link className="text-light" to="#" aria-label="Instagram">
              <i className="bi bi-instagram" style={{ fontSize: "1.5rem" }}></i>
            </Link>
          </li>
          <li className="ms-3">
            <Link className="text-light" to="#" aria-label="Facebook">
              <i className="bi bi-facebook" style={{ fontSize: "1.5rem" }}></i>
            </Link>
          </li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
