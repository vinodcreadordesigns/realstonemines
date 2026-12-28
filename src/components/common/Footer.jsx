import { useState } from "react";
import { Link } from "react-router-dom";
import { useReducedMotion } from "framer-motion";
import { contact, social } from "../../data/siteData";

const navLinks = [["About Us", "/about/who-we-are"], ["Solutions", "/solutions"], ["Products", "/products"], ["Projects", "/projects"], ["Plant & Facilities", "/plant-facilities"], ["Contact Us", "/contact"]];
const legal = [["Privacy Policy", "/privacy-policy"], ["Terms & Conditions", "/terms"], ["Refund Policy", "/refund-policy"], ["Cancellation Policy", "/cancellation-policy"], ["Delivery Policy", "/delivery-policy"], ["Cookie Policy", "/cookie-policy"]];

const linkClass = "block py-1 font-mono text-sm text-white/55 hover:text-white transition-colors";

function Col({ title, children }) {
  return (
    <div className="border-t border-white/10 pt-8">
      <h3 className="!text-[#7cc0ff] text-2xl font-normal mb-6">{title}</h3>
      {children}
    </div>
  );
}

const toLinks = (list) =>
  list.map(([n, u]) => <Link key={u} to={u} className={linkClass}>{n}</Link>);

function Smoke() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 -top-24 bottom-0">
      <style>{`
        @keyframes smokeRise {
          0%   { transform: translate(0, 40%) scale(0.6); opacity: 0; }
          30%  { opacity: 0.45; }
          100% { transform: translate(40px, -60%) scale(1.8); opacity: 0; }
        }
        .smoke-puff { opacity: 0; animation: smokeRise linear infinite; }
        @media (prefers-reduced-motion: reduce) {
          .smoke-puff { animation: none; opacity: 0.2; }
        }
      `}</style>

      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={i}
          className="smoke-puff absolute bottom-0 aspect-square w-[24%] rounded-full blur-2xl"
          style={{
            left: `${(i % 7) * 13}%`,
            background: "radial-gradient(circle, rgba(203,213,225,0.55), transparent 70%)",
            animationDuration: `${7 + (i % 4)}s`,
            animationDelay: `-${i * 1.3}s`,
          }}
        />
      ))}
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");
  const reduce = useReducedMotion();

  async function subscribe(e) {
    e.preventDefault();
    const E = import.meta.env;
    const details = "Please send me updates: " + email;
    if (!E.VITE_EMAILJS_SERVICE_ID) {
      location.href = `mailto:${contact.email}?subject=Subscribe&body=${encodeURIComponent(details)}`;
      setStatus("Press send in your email app to subscribe.");
      return;
    }
    setStatus("Sending…");
    try {
      const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: E.VITE_EMAILJS_SERVICE_ID,
          template_id: E.VITE_EMAILJS_TEMPLATE_ID,
          user_id: E.VITE_EMAILJS_PUBLIC_KEY,
          template_params: { name: "Subscriber", email, details },
        }),
      });
      if (!r.ok) throw new Error();
      setStatus("Request sent.");
      setEmail("");
    } catch {
      setStatus("Not sent. Please try again.");
    }
  }

  const socials = [
    ["WhatsApp", `https://wa.me/${contact.wa}`],
    ["Email", `mailto:${contact.email}`],
    ["Call", `tel:+${contact.wa}`],
    ...Object.entries(social).filter(([, u]) => u),
  ];

  return (
    <footer className="mt-20 overflow-hidden bg-[#0d1117] pt-16 pb-6 text-white">
      <div className="wrap">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <Col title="Navigation">{toLinks(navLinks)}</Col>
          <Col title="Legal">{toLinks(legal)}</Col>

          <Col title="Contact">
            <p className="font-mono text-sm leading-relaxed text-white/55">{contact.address}</p>
            <a href={`tel:+${contact.wa}`} className={`${linkClass} mt-3`}>{contact.phone}</a>
            <a href={`mailto:${contact.email}`} className={`${linkClass} break-all`}>{contact.email}</a>
          </Col>

          <Col title="Stay ahead with industry insights">
            <form onSubmit={subscribe} className="flex flex-col items-end gap-4">
              <input
                type="email"
                required
                aria-label="Your email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/20 bg-transparent px-4 py-3 font-mono text-sm focus:border-[#60a5fa]"
              />
              <button className="rounded-lg bg-[#e8f2ff] px-6 py-3 font-mono text-sm text-[#0d1117] hover:bg-[#60a5fa] transition-colors">
                Subscribe
              </button>
            </form>
            <p role="status" className="mt-2 text-sm">{status}</p>
            <div className="mt-4 flex flex-wrap justify-end gap-4 font-mono text-xs">
              {socials.map(([n, u]) => (
                <a key={n} href={u} target="_blank" rel="noreferrer" className="text-white/55 hover:text-[#7cc0ff]">{n}</a>
              ))}
            </div>
          </Col>
        </div>

        {/* Brand name: peeche smoke, upar animated gradient border */}
        <div className="relative isolate mt-12">
          <Smoke />

          <svg viewBox="0 0 1000 190" role="img" aria-label="RealStone" className="relative block w-full">
            <defs>
              <linearGradient id="brandFlow" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="500" y2="0" spreadMethod="reflect">
                <stop offset="0" stopColor="#1d4ed8" />
                <stop offset="0.5" stopColor="#60a5fa" />
                <stop offset="1" stopColor="#e2e8f0" />
                {!reduce && (
                  <animateTransform
                    attributeName="gradientTransform"
                    type="translate"
                    from="0 0"
                    to="1000 0"
                    dur="5s"
                    repeatCount="indefinite"
                  />
                )}
              </linearGradient>
            </defs>
            <text
              x="500"
              y="160"
              textAnchor="middle"
              textLength="980"
              lengthAdjust="spacingAndGlyphs"
              fontFamily="Saira, sans-serif"
              fontWeight="700"
              fontSize="190"
              fill="none"
              stroke="url(#brandFlow)"
              strokeWidth="2"
            >
              REALSTONE
            </text>
          </svg>
        </div>

        <div className="relative mt-6 flex flex-col items-center gap-3 font-mono text-xs text-white/55 md:flex-row md:justify-between">
          <span className="text-center">© {new Date().getFullYear()} Real Stone Mines Private Limited. All rights reserved.</span>
          <button onClick={() => dispatchEvent(new Event("cookie-settings"))} className="hover:text-white">
            Cookie settings
          </button>
          <span>Made by <span className="font-semibold text-white">Creador Designs</span></span>
        </div>
      </div>
    </footer>
  );
}