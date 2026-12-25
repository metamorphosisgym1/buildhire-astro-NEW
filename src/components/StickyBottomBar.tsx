import { useState, useEffect } from "react";
import { Phone } from "lucide-react";

// Phones only: from 768px the header keeps the same two buttons in view.
// bookHref: the booking form on this page ("#form" on machine pages with their own form).
export default function StickyBottomBar({ bookHref = "/#booking" }: { bookHref?: string } = {}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Out of the way while the booking form is on screen.
      const form = (document.getElementById("booking") ?? document.getElementById("form"))?.getBoundingClientRect();
      const formOnScreen = !!form && form.top < window.innerHeight && form.bottom > 0;
      setVisible(window.scrollY > window.innerHeight && !formOnScreen);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-card/95 backdrop-blur-sm border-t border-secondary px-4 sm:px-6 py-3">
      <div className="container mx-auto px-0 sm:px-8 flex flex-row items-center justify-between gap-2 sm:gap-3">
        <a
          href="tel:1300157882"
          className="flex min-h-[44px] flex-1 sm:flex-none items-center justify-center gap-2 rounded-md border border-foreground/30 px-2 sm:px-3 whitespace-nowrap text-foreground font-semibold text-sm"
        >
          <Phone size={16} className="text-[var(--color-primary)]" />
          1300 157 882
        </a>
        <div className="flex flex-1 sm:flex-none justify-end">
          <a
            href={bookHref}
            className="flex-1 sm:flex-none text-center bg-primary text-primary-foreground px-2 sm:px-4 py-3 min-h-[44px] whitespace-nowrap rounded-md text-sm font-semibold hover:scale-105 transition-transform"
          >
            Book Equipment Now
          </a>
        </div>
      </div>
    </div>
  );
}
