import React from "react";

const testimonials = [
  {
    name: "Amit Sharma",
    text: "Thanks to IELTS Pro, I scored Band 8. The AI feedback was a game changer!",
  },
  {
    name: "Sophia Fernandes",
    text: "The speaking practice sessions boosted my confidence a lot. Highly recommended!",
  },
  {
    name: "Rahul Verma",
    text: "Mock tests felt just like the real exam. I was fully prepared on exam day.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-light py-5">
      <div className="container">
        <h2 className="fw-bold text-center mb-4">What Our Students Say</h2>
        <div className="row g-4">
          {testimonials.map((t, i) => (
            <div className="col-md-4" key={i}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <p className="fst-italic text-muted">"{t.text}"</p>
                  <h6 className="fw-bold text-primary mt-3">{t.name}</h6>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
