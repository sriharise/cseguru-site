import React from "react";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "Anjali R.",
    role: "GATE Aspirant",
    feedback:
      "CSE Guru helped me build a solid foundation in DSA and TOC. The explanations are super clear and exam-focused!",
  },
  {
    name: "Karthik M.",
    role: "Computer Science Student",
    feedback:
      "I never thought OS and Algorithms could be this easy to understand. The playlists are gold!",
  },
  {
    name: "Sowmya D.",
    role: "University Topper",
    feedback:
      "These courses helped me revise fast before my semester exams. Can’t wait for more series!",
  },
];

const Testimonials: React.FC = () => (
  <section className="mx-auto max-w-6xl px-4 pt-8 sm:pt-10">
    <h2 className="mb-4 text-xl font-bold tracking-tight text-white sm:text-2xl">What Learners Say</h2>
    <div className="grid gap-3 md:grid-cols-3">
      {testimonials.map((testimonial) => (
        <article
          key={testimonial.name}
          className="rounded-xl border border-slate-700/80 bg-gradient-to-br from-slate-800 to-slate-900 p-4 shadow-lg shadow-black/10"
        >
          <Quote aria-hidden="true" className="mb-2 h-5 w-5 fill-amber-400 text-amber-400" />
          <p className="text-base leading-relaxed text-slate-200">{testimonial.feedback}</p>
          <p className="mt-4 text-base font-bold text-white">— {testimonial.name}</p>
          <p className="mt-0.5 text-xs text-slate-400">{testimonial.role}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Testimonials;
