import React from "react";

export default function Hero() {
  return (
    <section id="home" className="bg-light pt-5 mt-5">
      <div className="container d-flex flex-column flex-md-row align-items-center py-5">
        <div className="col-md-6">
          <h1 className="fw-bold display-5 text-dark">
            Achieve Your Dream IELTS Band Score
          </h1>
          <p className="lead text-muted mt-3">
            Join thousands of students who improved their IELTS scores with our
            expert trainers, AI tools, and real practice.
          </p>
          <button className="btn btn-primary btn-lg mt-3">Get Started</button>
        </div>
        <div className="col-md-6 mt-4 mt-md-0 text-center">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="IELTS Preparation"
            className="img-fluid rounded shadow"
          />
        </div>
      </div>
    </section>
  );
}
