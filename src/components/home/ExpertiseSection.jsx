import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { H } from "../common/ui";

const ITEMS = [
  {
    title: "Mining & Quarrying",
    text: "Stone extraction at the source.",
    img: "aggregate",
    to: "/mining-quarrying",
  },
  {
    title: "Crushing, Screening & Washing",
    text: "Clean, graded aggregates and sand.",
    img: "safety",
    to: "/crushing-screening-washing",
  },
  {
    title: "Ready Mix Concrete",
    text: "Batched at our plant and delivered to your site.",
    img: "mixer",
    to: "/ready-mix-concrete",
  },
];

const ease = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

export default function ExpertiseSection() {
  const reduce = useReducedMotion();

  return (
    <section className="wrap pt-24 pb-20">
      <H>What we do</H>

      <div className="mt-10 grid gap-7 md:grid-cols-3">
        {ITEMS.map((item, i) => (
          <motion.div
            key={item.to}
            initial={reduce ? false : { opacity: 0, y: 70 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: i * 0.18, ease: "easeOut" }}
          >
            <Link
              to={item.to}
              className="group relative block h-[420px] overflow-hidden rounded-3xl bg-deep shadow-lg transition duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              <img
                src={`/img/${item.img}.webp`}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
              />
              {/* Hidden below the card; the blue text box rises to the top on hover */}
              <div
                className={`absolute inset-x-0 top-full bg-[#064c76]/90 p-6 transition-all group-hover:top-0 group-focus-visible:top-0 [@media(hover:none)]:-translate-y-full ${ease}`}
              >
                <h3 className="!text-white text-2xl">{item.title}</h3>
                <p className="mt-2 text-white/80">{item.text}</p>
                <span className="mt-4 inline-flex items-center gap-2 font-bold text-white">
                  Explore
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </span>
                <div className="mt-4 h-1 w-10 rounded bg-white transition-all duration-500 group-hover:w-full" />
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
}