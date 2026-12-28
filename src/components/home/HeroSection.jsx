import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const SLIDES = [
  { desktop: "/img/realstone-bg.jpg", mobile: "/img/realstone-bg-mobile.jpg" },
  { desktop: "/img/realstone-bg-2.jpg", mobile: "/img/realstone-bg-2-mobile.jpg" },
];

const SMALL = "text-[0.6em] font-light";

const LINES = [
  ["Experience The", SMALL],
  ["Strength", ""],
  [<>& Power <span className={SMALL}>with</span></>, ""],
  ["Real Stone", ""],
  ["Ready Mix", ""],
];

export default function HeroSection() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const slide = SLIDES[index];

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % SLIDES.length), 5000);
    return () => clearInterval(timer);
  }, [reduce]);

  return (
    <section className="relative overflow-hidden h-[calc(100svh-5rem)] min-h-[520px] sm:min-h-[420px]">
      <AnimatePresence initial={false}>
        <motion.picture
          key={slide.desktop}
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 block"
        >
          {/* 640px se chhoti screen par mobile image */}
          <source media="(max-width: 639px)" srcSet={slide.mobile} />
          <img src={slide.desktop} alt="" className="w-full h-full object-cover" />
        </motion.picture>
      </AnimatePresence>

      {/* Mobile: box neeche | Tablet/Desktop: box right side */}
      <div className="absolute inset-x-0 bottom-0 py-5 px-5 bg-black/80 flex flex-col justify-center sm:inset-y-0 sm:left-auto sm:right-0 sm:w-[46%] md:right-[6%] md:w-[32%] lg:px-8">
        <div className="w-full [container-type:inline-size]">
          <h1 className="!text-white font-normal ![font-family:'Saira',sans-serif] text-[min(9cqw,2.25rem)] sm:text-[min(13cqw,3.25rem)] !leading-tight whitespace-nowrap">
            {LINES.map(([text, style], i) => (
              <motion.span
                key={i}
                className={"block " + style}
                initial={reduce ? false : { opacity: 0, x: i % 2 === 0 ? "-100vw" : "100vw" }}
                animate={{ opacity: 1, x: "0vw" }}
                transition={{ duration: 1.1, delay: 0.3 + i * 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                {text}{" "}
              </motion.span>
            ))}
          </h1>

          <motion.div
            className="mt-4 sm:mt-5"
            initial={reduce ? false : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.9 }}
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full border-2 border-white bg-transparent px-6 py-3 text-sm font-semibold !text-white transition-colors hover:bg-white hover:!text-black md:text-base"
            >
              Talk to Our Expert
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}