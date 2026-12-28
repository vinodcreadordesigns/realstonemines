import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { steps } from "../../data/siteData";
export const Reveal = ({ children, x = 0, d = 0, className }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, x, y: x ? 0 : 40 }}
    whileInView={{ opacity: 1, x: 0, y: 0 }}
    viewport={{ once: true, amount: 0.15 }}
    transition={{ duration: 0.6, delay: d }}
  >
    {children}
  </motion.div>
);
export function Tilt({ children }) {
  const rx = useSpring(useMotionValue(0)),
    ry = useSpring(useMotionValue(0));
  return (
    <motion.div
      style={{ rotateX: rx, rotateY: ry, transformPerspective: 900 }}
      className="h-full"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        rx.set(-((e.clientY - r.top) / r.height - 0.5) * 8);
        ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
      }}
      onPointerLeave={() => {
        rx.set(0);
        ry.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}
export function Card({ title, text, img, to, demo }) {
  const body = (
    <div className="group h-full overflow-hidden rounded-2xl bg-white border border-mist hover:shadow-xl transition-shadow">
      {img && (
        <div className="relative overflow-hidden">
          <img
            src={`/img/${img}.webp`}
            alt={title}
            loading="lazy"
            className="w-full h-48 object-cover transition duration-500 group-hover:scale-110"
          />
          {demo && (
            <span className="absolute top-2 left-2 bg-ink text-white text-xs px-2 py-1 rounded">
              Demo
            </span>
          )}
        </div>
      )}
      <div className="p-5">
        <h3 className="text-lg group-hover:text-blue">{title}</h3>
        {text && <p className="mt-2 text-sm">{text}</p>}
      </div>
    </div>
  );
  return (
    <Reveal className="h-full">
      <Tilt>
        {to ? (
          <Link to={to} className="block h-full">
            {body}
          </Link>
        ) : (
          body
        )}
      </Tilt>
    </Reveal>
  );
}
export const Grid = ({ children }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">{children}</div>
);
export const H = ({ children }) => (
  <Reveal>
    <h2 className="grad text-3xl md:text-4xl mb-8">{children}</h2>
  </Reveal>
);
const SPOTS = [
  "md:col-start-1 md:row-start-1",
  "md:col-start-2 md:row-start-1",
  "md:col-start-3 md:row-start-1",
  "md:col-start-4 md:row-start-1",
  "md:col-start-4 md:row-start-2",
  "md:col-start-3 md:row-start-2",
  "md:col-start-2 md:row-start-2",
  "md:col-start-1 md:row-start-2",
];
export const Process = () => (
  <section className="wrap py-16">
    <H>
      Our Process
      <span className="block text-xl">From plant to project</span>
    </H>
    <ol className="grid grid-cols-2 md:grid-cols-4 auto-rows-fr gap-x-4 gap-y-10">
      {steps.map((s, i) => (
        <li key={s} className={`relative ${SPOTS[i]}`}>
          {i < steps.length - 1 && (
            <span
              aria-hidden="true"
              className={`hidden md:block absolute bg-steel ${
                i === 3
                  ? "left-1/2 top-7 w-1 -ml-0.5 h-[calc(100%+2.5rem)]"
                  : `top-7 -mt-0.5 h-1 w-[calc(100%+1rem)] ${i < 3 ? "left-1/2" : "right-1/2"}`
              }`}
            />
          )}
          <Reveal d={i * 0.15} className="relative h-full">
            <div className="group flex h-full flex-col items-center gap-3">
              <div className="relative">
                <span
                  className="absolute right-full top-1/2 -translate-y-1/2 mr-2 font-cond font-bold text-6xl text-transparent"
                  style={{ WebkitTextStroke: "2px #92999F" }}
                >
                  {i + 1}
                </span>
                <span className="w-14 h-14 rounded-full bg-steel text-white grid place-items-center text-2xl group-hover:bg-blue group-hover:rotate-12 transition">
                  {["🔍", "🖥", "🔄", "✅", "🚚", "⏱", "📋", "⭐"][i]}
                </span>
              </div>
              <span className="flex w-full flex-1 items-center justify-center rounded-lg text-center font-cond font-bold text-base md:text-lg text-grey bg-mist px-3 py-3 group-hover:bg-blue group-hover:text-white transition">
                {s}
              </span>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  </section>
);
export const Smart = () => (
  <section className="wrap py-10">
    <Reveal>
      <div className="rounded-[2.5rem] overflow-hidden bg-grey text-white grid md:grid-cols-[1.2fr_1fr_1.2fr] items-center">
        <img
          src="/img/smart.webp"
          alt="Concrete plant"
          className="h-full w-full object-cover"
          style={{ maskImage: "linear-gradient(90deg,#000 60%,transparent)" }}
        />
        <div className="p-6 font-cond font-bold text-3xl italic">
          <img
            src="/img/logo.png"
            alt="Real Stone"
            className="w-56 brightness-0 invert mb-3"
          />
          SMART CONCRETE SOLUTION
        </div>
        <ul className="p-6 font-cond text-2xl">
          {[
            "Sustainable Material",
            "Mix Design Customization",
            "Automated Process",
            "Ready to use",
            "Timely Delivery",
          ].map((t, i) => (
            <li key={t} className="flex gap-3 items-center">
              <motion.b
                initial={{ rotateY: 90 }}
                whileInView={{ rotateY: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                className="w-9 h-9 border-2 grid place-items-center"
              >
                {"SMART"[i]}
              </motion.b>
              {t}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  </section>
);
export function FAQ({ items }) {
  const [o, setO] = useState(0);
  return (
    <div>
      {items.map(([q, a], i) => (
        <div key={q} className="border-b border-steel/30">
          <button
            className="w-full text-left py-4 font-bold text-ink flex justify-between"
            aria-expanded={o === i}
            onClick={() => setO(o === i ? -1 : i)}
          >
            {q}
            <span>{o === i ? "−" : "+"}</span>
          </button>
          <motion.div
            initial={false}
            animate={{ height: o === i ? "auto" : 0 }}
            className="overflow-hidden"
          >
            <p className="pb-4">{a}</p>
          </motion.div>
        </div>
      ))}
    </div>
  );
}
export const CTA = () => (
  <section className="wrap mt-16">
    <Reveal>
      <div className="relative isolate overflow-hidden rounded-xl border border-neutral-200 bg-white px-6 py-8 text-center md:py-10">
        {/* Background watermark: silos */}
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 h-full w-full text-neutral-900 opacity-[0.07]"
          viewBox="0 0 900 360"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          {[190, 310, 430].map((x) => (
            <path
              key={x}
              d={`M${x} 60q50-35 100 0v210l-32 50h-36l-32-50zM${x} 60h100M${x} 130h100M${x} 210h100M${x} 270h100M${x + 18} 70v190M${x + 30} 70v190M${x + 12} 290v70M${x + 88} 290v70`}
            />
          ))}
          <path d="M560 360V90h150v270M560 140h150M560 200h150M560 260h150M560 90l150 50l-150 60l150 60l-150 60M545 90h180M575 90V60h120v30" />
          <path d="M0 300L190 180M0 330L190 210M20 288v72M70 256v104M130 218v142M720 360V190l180 60M740 197v163M800 217v143M860 237v123" />
        </svg>

        <h2
          className="text-neutral-800"
          style={{ fontFamily: "'Roboto Condensed', 'Arial Narrow', sans-serif" }}
        >
          <span className="block text-3xl font-bold md:text-4xl">Please Do Disturb</span>
          <span className="mt-1 block text-2xl font-light md:text-3xl">
            We're Happy to Help You!
          </span>
        </h2>

        <div className="mt-5 flex flex-wrap justify-center gap-3">
          <Link
            to="/get-a-quote"
            className="rounded-md border-2 border-neutral-800 bg-neutral-800 px-6 py-2 font-semibold text-white transition-colors hover:bg-neutral-950"
          >
            Get a Quote
          </Link>
          <Link
            to="/contact"
            className="rounded-md border-2 border-neutral-800 bg-white px-6 py-2 font-semibold text-neutral-800 transition-colors hover:bg-neutral-100"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </Reveal>
  </section>
);