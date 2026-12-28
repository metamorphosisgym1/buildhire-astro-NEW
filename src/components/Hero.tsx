import { ChevronDown } from "lucide-react";
import { googleProfileUrl, googleReviewCount } from "../data/googleReviews";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        poster="/video/hero-poster.webp"
        className="absolute inset-0 w-full h-full object-cover scale-[2] object-[85%_35%]"
        aria-hidden="true"
      >
        {/* Phones show the still poster only, so they download no video. */}
        <source src="/video/hero-bg-desktop.mp4" type="video/mp4" media="(min-width: 768px)" />
      </video>
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/50" />
      {/* Content */}
      <div className="relative z-10 text-center px-6 pt-28 pb-20 md:py-0 max-w-4xl mx-auto">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white leading-tight mb-6 animate-fade-in-up">
          Excavator Hire <span className="text-primary">Sydney</span>
        </h1>
        <p
          className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto"
          style={{ animationDelay: "0.2s" }}
        >
          Book a 0.8T to 14.5T excavator before 12pm for guaranteed next-day delivery across Sydney. Dry hire from $200 a day, plus GST. BuildHire is a dry hire excavator yard in Arncliffe for <a href="/industries/builders/" className="underline underline-offset-4 hover:text-white transition-colors">builders, concretors</a> and <a href="/industries/plumbers/" className="underline underline-offset-4 hover:text-white transition-colors">plumbers</a> across Sydney.
        </p>
        {/* Dual CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
          <a
            href="#booking"
            className="inline-block bg-primary text-primary-foreground px-10 py-4 rounded-md font-bold text-lg hover:scale-105 transition-transform"
          >
            Start a Quote Request →
          </a>
          <a
            href="#equipment"
            className="inline-block border-2 border-primary text-primary px-10 py-4 rounded-md font-bold text-lg hover:bg-primary/10 transition-colors"
          >
            View Our Fleet
          </a>
        </div>
        {/* Call quick link */}
        <a
          href="tel:1300157882"
          className="inline-flex min-h-[44px] items-center gap-2 text-white/90 hover:text-white text-sm transition-colors"
        >
          Or call 1300 157 882 for a delivery quote
        </a>
        <p className="mt-2"><a href={googleProfileUrl} target="_blank" rel="noopener" className="inline-flex min-h-[44px] items-center text-white/90 hover:text-white text-sm font-semibold underline underline-offset-4">Rated 5.0 on Google from {googleReviewCount} reviews</a></p>
      </div>
      {/* Scroll arrow */}
      <a
        href="#stats"
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/60 animate-bounce-arrow"
        aria-label="Scroll down"
      >
        <ChevronDown size={36} />
      </a>
    </section>
  );
}
