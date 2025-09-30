import React from "react";

const features = [
  {
    icon: "🎤",
    title: "Speaking Practice",
    desc: "One-on-one live practice sessions with trainers.",
  },
  {
    icon: "📝",
    title: "Mock Tests",
    desc: "Full-length IELTS mock tests with instant feedback.",
  },
  {
    icon: "🤖",
    title: "AI Band Score",
    desc: "AI-powered evaluation to predict your IELTS score.",
  },
  {
    icon: "📚",
    title: "Study Materials",
    desc: "Access to curated notes, guides, and practice questions.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-5">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Why Choose Us?</h2>
        <div className="row g-4">
          {features.map((f, i) => (
            <div className="col-md-6 col-lg-3" key={i}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <div className="fs-1">{f.icon}</div>
                  <h5 className="card-title mt-3">{f.title}</h5>
                  <p className="text-muted">{f.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
