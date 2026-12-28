import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { animate, motion, useInView, useReducedMotion } from "framer-motion";

const STATS = [
  [10, "Concrete Grades"],
  [8, "Process Steps"],
  [9, "Plant Features"],
  [5, "IS Standards"],
];

// gol cut: card ke bahar 6px par (gap ka beech)
const cut = (x, y) =>
  `radial-gradient(circle 26px at ${x} ${y}, transparent 97%, #000 100%)`;
const TR = cut("calc(100% + 6px)", "18px");
const TL = cut("-6px", "18px");
const BR = cut("calc(100% + 6px)", "calc(100% - 18px)");
const BL = cut("-6px", "calc(100% - 18px)");
const NOTCHES = [[TR], [TL, BR], [BL, TR], [TL]];

const ARROWS = [["↘", "top-0.5"], ["↑", "bottom-0.5"], ["↙", "top-0.5"]];

function Count({ to, run }) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!run) return setValue(0);
    const controls = animate(0, to, {
      duration: 1.4,
      delay: 0.5,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [to, run]);
  return value;
}

export default function StatsSection() {
  const grid = useRef(null);
  const cards = useRef([]);
  const inView = useInView(grid, { amount: 0.5 });
  const reduce = useReducedMotion();
  const [offsets, setOffsets] = useState([]);
  const [wide, setWide] = useState(false);
  const show = inView || reduce;

  // har card pehle card se kitna door hai
  useLayoutEffect(() => {
    const measure = () => {
      const first = cards.current[0];
      setOffsets(
        cards.current.map((el) => ({
          x: first.offsetLeft - el.offsetLeft,
          y: first.offsetTop - el.offsetTop,
        })),
      );
      setWide(window.innerWidth >= 768);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <section className="bg-deep text-white py-12">
      <div ref={grid} className="wrap relative grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
        {STATS.map(([n, label], i) => (
          <motion.div
            key={label}
            ref={(el) => (cards.current[i] = el)}
            className="relative"
            style={{ zIndex: STATS.length - i }}
            initial={false}
            animate={
              show
                ? { x: 0, y: 0, scale: 1 }
                : { x: offsets[i]?.x ?? 0, y: offsets[i]?.y ?? 0, scale: i ? 0.92 : 1 }
            }
            transition={
              show && !reduce
                ? { type: "spring", stiffness: 70, damping: 14, delay: i * 0.12 }
                : { duration: 0 }
            }
          >
            <div
              className="h-40 rounded-2xl bg-deep [background-image:linear-gradient(#ffffff1f,#ffffff1f)] flex flex-col items-center justify-center px-3"
              style={
                wide
                  ? {
                      maskImage: NOTCHES[i].join(","),
                      WebkitMaskImage: NOTCHES[i].join(","),
                      maskComposite: "intersect",
                      WebkitMaskComposite: "source-in",
                    }
                  : undefined
              }
            >
              <b className="font-head text-5xl">
                {reduce ? n : <Count to={n} run={inView} />}
              </b>
              <p className="mt-3 text-sm">{label}</p>
            </div>

            {ARROWS[i] && (
              <motion.span
                aria-hidden="true"
                className={`hidden md:flex absolute -right-[22px] ${ARROWS[i][1]} z-10 h-8 w-8 items-center justify-center rounded-full bg-white/15`}
                initial={false}
                animate={{ opacity: show ? 1 : 0, scale: show ? 1 : 0 }}
                transition={{ delay: show ? 1 : 0 }}
              >
                {ARROWS[i][0]}
              </motion.span>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}