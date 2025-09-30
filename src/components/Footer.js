import React from "react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-primary text-white py-4 mt-5">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <p className="mb-2 mb-md-0">
          &copy; {new Date().getFullYear()} IELTS Pro. All rights reserved.
        </p>
        <ul className="nav">
          <li className="nav-item">
            <a className="nav-link text-white" href="#home">Home</a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-white" href="#features">Features</a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-white" href="#testimonials">Testimonials</a>
          </li>
          <li className="nav-item">
            <a className="nav-link text-white" href="#contact">Contact</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
