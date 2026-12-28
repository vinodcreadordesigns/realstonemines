import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const IMAGES = ["/img/realstone-bg.jpg", "/img/realstone-bg-2.jpg"];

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

  useEffect(() => {
    if (reduce) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % IMAGES.length), 5000);
    return () => clearInterval(timer);
  }, [reduce]);

  return (
    <section className="relative overflow-hidden h-[calc(100svh-5rem)] min-h-[420px]">
      <AnimatePresence initial={false}>
        <motion.img
          key={IMAGES[index]}
          src={IMAGES[index]}
          alt=""
          initial={{ x: "100%" }}
          animate={{ x: 0 }}
          exit={{ x: "-100%" }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </AnimatePresence>

      <div className="absolute inset-y-0 right-0 md:right-[6%] w-[75%] sm:w-[46%] md:w-[32%] bg-black/80 flex flex-col justify-center px-5 lg:px-8">
        <div className="w-full [container-type:inline-size]">
          <h1 className="!text-white font-normal ![font-family:'Saira',sans-serif] text-[min(13cqw,3.25rem)] !leading-tight whitespace-nowrap">
            {LINES.map(([text, style], i) => {
              const fromLeft = i % 2 === 0; // 1st, 3rd, 5th line left se

              return (
                <motion.span
                  key={i}
                  className={"block " + style}
                  initial={reduce ? false : { opacity: 0, x: fromLeft ? "-100vw" : "100vw" }}
                  animate={{ opacity: 1, x: "0vw" }}
                  transition={{
                    duration: 1.1,
                    delay: 0.3 + i * 0.2,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  {text}{" "}
                </motion.span>
              );
            })}
          </h1>

          <motion.div
            className="mt-5"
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