import { useState } from "react";
import { Facebook, Instagram, ArrowRight, Shield } from "lucide-react";

export default function Footer({ bookHref = "/#booking" }: { bookHref?: string } = {}) {
  const [email, setEmail] = useState("");
  const accreditations: { name: string; icon: typeof Shield; subtitle: string }[] = [
    // Add only accreditations Will can show proof of (removed "SafeWork NSW Safety Certified" 10 Oct 2026 until confirmed)
  ];

  return (
    <footer id="contact" className="bg-emerald border-t border-emerald-foreground/10">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Logo + description */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xl font-bold text-white">BuildHire</span>
            </div>
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              Sydney excavator hire and construction equipment rental. Dry hire across Sydney, with delivery quoted for your job.
            </p>
            {/* Accreditation */}
            <div className="flex flex-wrap items-center gap-3 mt-2">
              {accreditations.map((acc) => (
                <div
                  key={acc.name}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-white/10 bg-white/5"
                >
                  <acc.icon size={14} className="text-white/80" />
                  <div>
                    <span className="text-white/80 text-xs font-bold block">{acc.name}</span>
                    <span className="text-white/80 text-[10px]">{acc.subtitle}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Equipment Directory */}
          <div>
            <h4 className="label-text text-xs text-white mb-4">Equipment</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/equipment/08t-mini-excavator-hire-sydney/" className="text-white/70 hover:text-white transition-colors">0.8T Mini Excavator</a></li>
              <li><a href="/equipment/1t-mini-excavator-hire-sydney/" className="text-white/70 hover:text-white transition-colors">1T Mini Excavator</a></li>
              <li><a href="/equipment/17t-mini-excavator-hire-sydney/" className="text-white/70 hover:text-white transition-colors">1.7T Mini Excavator</a></li>
              <li><a href="/equipment/35t-excavator-hire-sydney/" className="text-white/70 hover:text-white transition-colors">3.5T Excavator</a></li>
              <li><a href="/equipment/55t-excavator-hire-sydney/" className="text-white/70 hover:text-white transition-colors">5.5T Excavator</a></li>
              <li><a href="/equipment/8t-excavator-hire-sydney/" className="text-white/70 hover:text-white transition-colors">8T Excavator</a></li>
              <li><a href="/equipment/145t-excavator-hire-sydney/" className="text-white/70 hover:text-white transition-colors">14.5T Excavator</a></li>
              <li><a href="/equipment/mini-dumper-hire-sydney/" className="text-white/70 hover:text-white transition-colors">Mini Dumper</a></li>
              <li><a href="/equipment/excavator-attachment-hire-sydney/" className="text-white/70 hover:text-white transition-colors">Excavator Attachments</a></li>
              <li><a href="/equipment/" className="text-white/70 hover:text-white transition-colors">All Equipment</a></li>
            </ul>
          </div>

          {/* Industries Directory */}
          <div>
            <h4 className="label-text text-xs text-white mb-4">Industries</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="/industries/pool-builders/" className="text-white/70 hover:text-white transition-colors">Pool Builders</a></li>
              <li><a href="/industries/landscapers/" className="text-white/70 hover:text-white transition-colors">Landscapers</a></li>
              <li><a href="/industries/builders/" className="text-white/70 hover:text-white transition-colors">Builders & Concreters</a></li>
              <li><a href="/industries/plumbers/" className="text-white/70 hover:text-white transition-colors">Plumbers & Drainage</a></li>
              <li><a href="/industries/civil-contractors/" className="text-white/70 hover:text-white transition-colors">Civil Contractors</a></li>
              <li><a href="/industries/demolition-contractors/" className="text-white/70 hover:text-white transition-colors">Demolition Contractors</a></li>
              <li><a href="/industries/property-developers/" className="text-white/70 hover:text-white transition-colors">Property Developers</a></li>
              <li><a href="/industries/drainage-contractors/" className="text-white/70 hover:text-white transition-colors">Drainage Contractors</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="label-text text-xs text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li><a href="mailto:info@buildhire.com.au" className="hover:text-white transition-colors">info@buildhire.com.au</a></li>
              <li><a href="tel:1300157882" className="hover:text-white transition-colors">1300 157 882</a></li>
              <li>
                <a
                  href="https://www.google.com/maps/place/Build+Hire/@-33.9408948,151.1462229,17z/data=!3m1!4b1!4m6!3m5!1s0x6b12b1f5096e47dd:0x7f336a7703f34d66!8m2!3d-33.9408948!4d151.1462229!16s%2Fg%2F11z3_y1zcp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Read our Google reviews
                </a>
              </li>
              <li>178 Princes Hwy, Arncliffe NSW 2205<br />Machine yard, pickups by arrangement</li>
              <li>Open 7 days, 5am to 8pm</li>
              <li className="pt-2 border-t border-white/10">
                <a href="/blog/" className="hover:text-white transition-colors">Blog</a>
              </li>
              <li><a href="/faq/" className="hover:text-white transition-colors">Hire FAQs</a></li>
              <li><a href="/answers/" className="hover:text-white transition-colors">Hire Answers</a></li>
              <li><a href="/about-us/" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="/contact/" className="hover:text-white transition-colors">Contact</a></li>
              <li><a href="/trade-partners/" className="hover:text-white transition-colors">Trade Partners</a></li>
              <li><a href={bookHref} className="hover:text-white transition-colors">Book Now</a></li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="label-text text-xs text-white mb-4">Get Exclusive Offers & Fleet Updates</h4>
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your work email"
                className="flex-1 min-w-0 bg-transparent border-b border-white/30 pb-2 text-white text-sm focus:border-primary focus:outline-none transition-colors placeholder:text-white/80"
                aria-label="Email address for fleet updates"
              />
              <a
                href={`mailto:info@buildhire.com.au?subject=Fleet Updates&body=Hi, I'd like to receive exclusive offers and fleet updates. My email is: ${email}`}
                className="shrink-0 bg-primary text-foreground p-2 rounded-md hover:scale-110 transition-transform"
                aria-label="Subscribe to fleet updates"
              >
                <ArrowRight size={18} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/80 text-xs">
            © {new Date().getFullYear()} Build Hire Pty Ltd (BuildHire). ABN 88 690 624 429. All rights reserved.{" "}
            <a href="/terms/" className="underline hover:text-white transition-colors">Hire terms</a>{" "}
            <a href="/privacy/" className="underline hover:text-white transition-colors">Privacy</a>
          </p>
          <div className="flex gap-4">
            {[
              { Icon: Facebook, href: "https://www.facebook.com/people/Build-Hire/61586999393373/", label: "Facebook" },
              { Icon: Instagram, href: "https://www.instagram.com/buildhiresydney/", label: "Instagram" },
            ].map(({ Icon, href, label }, i) => (
              <a
                key={i}
                href={href}
                target={href !== "#" ? "_blank" : undefined}
                rel={href !== "#" ? "noopener noreferrer" : undefined}
                className="text-white/80 hover:text-primary transition-colors"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-6 pt-4 border-t border-white/10 text-center">
        <p className="text-xs text-white/80">Powered by <a href="https://www.presciaiq.com.au" target="_blank" rel="noopener nofollow" className="text-white/80 hover:text-white transition-colors">PresciaIQ</a></p>
      </div>
    </footer>
  );
}
