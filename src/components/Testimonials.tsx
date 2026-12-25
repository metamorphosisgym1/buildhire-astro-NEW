import { Star, User } from "lucide-react";
import { googleTextReviews, machinePageReviews } from "../data/googleReviews";

// Real Google reviews only, word for word from the Google listing (Murphy, 25 Dec 2026).
const testimonials = [
  googleTextReviews[0],
  machinePageReviews["1.7T"],
  machinePageReviews.larger,
];

function TestimonialCard({ t }: { t: typeof testimonials[0] }) {
  return (
    <div className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-8 flex flex-col justify-between">
      <div>
        <div className="flex gap-1 mb-4" role="img" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={18} className="fill-primary text-primary" />
          ))}
        </div>
        <p className="text-white/80 leading-relaxed mb-2 italic whitespace-pre-line">
          "{t.text}"
        </p>
      </div>
      <div className="flex items-center gap-3 mt-4">
        <div className="w-12 h-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center flex-shrink-0">
          <User size={20} className="text-white/60" />
        </div>
        <div>
          <p className="font-bold text-white">{t.name}</p>
          <p className="text-sm text-white/80">Google review, {t.date}</p>
        </div>
      </div>
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="relative py-24 px-6 overflow-hidden" aria-labelledby="testimonials-heading">
      <img
        src="/assets/bg-excavator-2-1100.webp" loading="lazy"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-black/50" />
      <div className="container mx-auto relative z-10">
        <p className="label-text text-primary text-center mb-3 text-sm">
          Client Feedback
        </p>
        <h2 id="testimonials-heading" className="text-3xl md:text-5xl font-bold text-white text-center mb-16">
          What Our Clients Say
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} t={t} />
          ))}
        </div>
      </div>
    </section>
  );
}
