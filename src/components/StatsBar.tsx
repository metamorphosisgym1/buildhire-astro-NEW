import { useEffect, useRef, useState } from "react";
import { googleReviewCount } from "../data/googleReviews";
const GOOGLE_PROFILE = "https://www.google.com/maps/place/Build+Hire/@-33.9408948,151.1462229,17z/data=!3m1!4b1!4m6!3m5!1s0x6b12b1f5096e47dd:0x7f336a7703f34d66!8m2!3d-33.9408948!4d151.1462229!16s%2Fg%2F11z3_y1zcp";
const stats: { value: number | string; suffix: string; label: string; href?: string }[] = [
  { value: 15, suffix: "+", label: "Items of Equipment" },
  { value: "Next Day", suffix: "", label: "Guaranteed delivery, 0.8T to 14.5T, booked before 12pm" },
  { value: "5.0", suffix: "", label: `Google rating from ${googleReviewCount} reviews`, href: GOOGLE_PROFILE },
];
function AnimatedNumber({ target, suffix }: { target: number | string; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [count, setCount] = useState(typeof target === "number" ? target : 0);
  useEffect(() => {
    if (typeof target !== "number") return;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    setCount(0);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          const interval = setInterval(() => {
            current += increment;
            if (current >= target) {
              setCount(target);
              clearInterval(interval);
            } else {
              setCount(Math.floor(current));
            }
          }, 1300 / steps);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);
  if (typeof target === "string") {
    return <span ref={ref}>{target}</span>;
  }
  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}
export default function StatsBar() {
  return (
    <section id="stats" className="bg-primary py-10 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`text-center py-4 ${
                i < stats.length - 1
                  ? "md:border-r md:border-black/20"
                  : ""
              }`}
            >
              <p className="text-5xl leading-none font-bold text-primary-foreground mb-2">
                <AnimatedNumber target={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-primary-foreground text-sm label-text">
                {stat.href ? <a href={stat.href} target="_blank" rel="noopener" className="underline underline-offset-4">{stat.label}</a> : stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
