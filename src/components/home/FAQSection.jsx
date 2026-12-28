import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { H, FAQ } from "../common/ui";
import { faqs } from "../../data/siteData";

// File location: public/img/truck.png
const TRUCK_SRC = "/img/truck.png";

// Set to true if your PNG truck faces RIGHT (it should face left)
const FLIP_IMAGE = false;

// Headlight position on the image (% from left / top). Adjust for your PNG.
const LAMP = { left: "7%", top: "68%" };

const STOP_MS = 1800;

const drive = {
  wait: { x: "130%", rotateY: -18, opacity: 0, transition: { duration: 0 } },
  in: {
    x: "0%",
    rotateY: 0,
    opacity: 1,
    transition: { duration: 1.8, ease: [0.22, 1, 0.36, 1] },
  },
  stop: { x: "0%", rotateY: 0, opacity: 1 },
  out: {
    x: "-135%",
    rotateY: 14,
    opacity: [1, 1, 0],
    transition: { duration: 1.6, ease: [0.6, 0, 0.9, 0.4] },
  },
};

function TruckScene() {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const inView = useInView(ref, { amount: 0.5 });
  const [phase, setPhase] = useState("wait");
  const moving = !reduce && (phase === "in" || phase === "out");
  const lightsOn = reduce || phase === "stop" || phase === "out";

  useEffect(() => {
    if (reduce) return;
    if (!inView) {
      setPhase("wait");
      return;
    }
    if (phase === "wait" || phase === "stop") {
      const timer = setTimeout(
        () => setPhase(phase === "wait" ? "in" : "out"),
        phase === "wait" ? 500 : STOP_MS
      );
      return () => clearTimeout(timer);
    }
  }, [phase, inView, reduce]);

  return (
    <div
      ref={ref}
      className="relative aspect-[16/9] w-full overflow-hidden"
      style={{ perspective: 900 }}
    >
      {/* Road */}
      <div className="absolute inset-x-0 bottom-0 h-[18%] rounded-md bg-neutral-800">
        <motion.div
          className="absolute top-1/2 h-1 w-[200%]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(90deg,#facc15 0 32px,transparent 32px 64px)",
          }}
          animate={{ x: moving ? [0, 64] : 0 }}
          transition={
            moving
              ? { duration: 0.35, ease: "linear", repeat: Infinity }
              : { duration: 0 }
          }
        />
      </div>

      {/* Truck */}
      <motion.div
        className="absolute bottom-[9%] left-[17.5%] w-[65%]"
        variants={drive}
        initial={reduce ? "stop" : "wait"}
        animate={reduce ? "stop" : phase}
        onAnimationComplete={(done) => {
          if (done === "in") setPhase("stop");
          if (done === "out") setPhase("wait");
        }}
      >
        {/* Ground shadow */}
        <div className="absolute inset-x-[5%] -bottom-1 h-4 rounded-[50%] bg-black/40 blur-md" />

        {/* Engine vibration / road bounce */}
        <motion.div
          className="relative"
          animate={{ y: reduce ? 0 : moving ? [0, -3, 0] : [0, -1, 0] }}
          transition={{ duration: moving ? 0.25 : 0.15, repeat: Infinity }}
        >
          <img
            src={TRUCK_SRC}
            alt="Real Stone ready mix concrete truck"
            className="block h-auto w-full drop-shadow-2xl"
            style={{ transform: FLIP_IMAGE ? "scaleX(-1)" : undefined }}
          />

          {/* Headlight beam and glow */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute"
            style={{ ...LAMP }}
            initial={false}
            animate={{ opacity: lightsOn ? [0, 1, 0.2, 1] : 0 }}
            transition={{ duration: lightsOn ? 0.5 : 0.1 }}
          >
            <div
              className="absolute right-0 top-0 h-20 w-48 -translate-y-1/2 blur-md"
              style={{
                background:
                  "linear-gradient(to left, rgba(250,204,21,.8), rgba(250,204,21,0))",
                clipPath: "polygon(100% 42%, 0 0, 0 100%, 100% 58%)",
              }}
            />
            <div className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-yellow-100 shadow-[0_0_18px_8px_rgba(253,224,71,0.8)]" />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default function FAQSection() {
  return (
    <section className="wrap overflow-x-clip py-10">
      <div className="grid items-start gap-10 md:grid-cols-2">
        <div className="min-w-0">
          <H>Common questions</H>
          <FAQ items={faqs} />
        </div>

        <div className="min-w-0 self-center md:sticky md:top-24">
          <TruckScene />
        </div>
      </div>
    </section>
  );
}