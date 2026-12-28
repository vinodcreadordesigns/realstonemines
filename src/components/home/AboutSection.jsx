import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "../common/ui";

// Line-art watermark: stone mine (left), crusher conveyor, RMC plant and mixer (right)
function PlantWatermark() {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 1600 600"
      preserveAspectRatio="xMidYMax slice"
      className="pointer-events-none absolute inset-0 h-full w-full text-black opacity-[0.09]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* clouds and birds */}
      <path d="M60 120q10-40 55-30q25-45 75-15q45-5 45 45M1220 100q15-35 55-22q30-35 70-5q40 0 40 27M300 70q14-14 26 0q12-14 26 0M370 105q10-10 18 0q8-10 18 0" />

      {/* mine benches with rock cracks */}
      <path d="M0 210L70 225L95 280L190 290L215 370L370 378L400 455L520 465L560 600" />
      <path d="M0 250L55 262L80 320L165 332L195 415L340 425L370 505L470 515L495 600M0 330L60 345L100 455L260 470L290 600M0 440L45 460L70 600" />
      <path d="M20 225l10 30M80 235l5 35M120 290l12 28M170 298l-6 25M235 375l14 32M300 380l-8 30M420 462l12 30M110 465l15 45M200 475l-10 50" />

      {/* excavator */}
      <rect x="232" y="350" width="112" height="24" rx="12" />
      <path d="M245 350v-30h35v-38h40l12 38v30zM288 290h26l7 24h-33zM332 325l55-85l50 55M344 335l48-72l36 40M437 295l-22 30q8 24 34 16l6-26z" />
      <circle cx="248" cy="362" r="7" />
      <circle cx="328" cy="362" r="7" />

      {/* stone heaps */}
      <path d="M430 600L540 505L650 600M580 600L665 535L760 600M520 540l18 10l-8 16l-20-6zM555 570l20-8l12 18l-22 8zM660 570l15 8l-10 14z" />

      {/* crusher hopper and conveyor */}
      <path d="M545 380h105l-28 55h-49zM560 435v70M635 435v70M555 380l-10-30h105l-10 30" />
      <path d="M622 435L880 190M638 455L896 210M622 435l37-15l-3-18l37-16l-3-18l37-16l-3-19l37-16l-3-18l37-16l-3-19l37-15l-3-19l37-15l-3-18l37-15" />
      <path d="M700 385v215M740 345v255M700 420l40 50l-40 50l40 50M810 280v320M845 250v350M810 310l35 50l-35 50l35 50l-35 50l35 50" />

      {/* RMC silos */}
      {[880, 975, 1070].map((x) => (
        <g key={x}>
          <path d={`M${x} 140q40-32 80 0v230l-27 60h-26l-27-60zM${x} 140h80M${x} 200h80M${x} 290h80M${x} 370h80`} />
          <path d={`M${x + 8} 390v210M${x + 72} 390v210M${x + 8} 450l64 70M${x + 72} 450l-64 70M${x + 40} 120v-25`} />
          <path d={`M${x + 14} 145v220M${x + 24} 145v220`} strokeWidth="1" />
        </g>
      ))}
      <path d="M870 110h290M870 95h290M880 95v15M930 95v15M980 95v15M1030 95v15M1080 95v15M1130 95v15" />

      {/* transit mixer truck */}
      <path d="M1185 535h285M1390 535v-90h55l30 45v45M1402 458h38l20 30h-58z" />
      <path d="M1190 440l55-45q70-5 120 32l15 50l-30 38q-80 15-135-20zM1235 398q35 55 20 108M1295 400q40 55 25 120M1190 440l-20-30h45l18 18" />
      {[1225, 1290, 1435].map((x) => (
        <g key={x}>
          <circle cx={x} cy="548" r="30" />
          <circle cx={x} cy="548" r="11" />
        </g>
      ))}

      {/* tower crane */}
      <path d="M1520 600V60M1555 600V60M1520 100l35 45l-35 45l35 45l-35 45l35 45l-35 45l35 45l-35 45l35 45l-35 45M1600 60H1230M1520 30L1230 60M1520 30l35 30M1290 60v110M1275 170h30v22h-30z" />

      {/* ground */}
      <path d="M0 590q200-8 400 0t400 0t400 0t400 0" />
    </svg>
  );
}

export default function AboutSection() {
  const reduce = useReducedMotion();

  return (
    <section className="relative isolate overflow-hidden">
      <PlantWatermark />

      <div className="wrap relative z-10 py-20 text-center">
        <Reveal x={0}>
          <h2 className="grad mx-auto max-w-3xl text-3xl md:text-5xl">
            Strength, Quality & Reliability in Every Foundation
          </h2>
          <p className="mx-auto my-6 max-w-2xl text-base md:text-lg leading-relaxed">
            Real Stone works across mining, aggregates and ready mix concrete,
            with modern batching, premium raw materials and strict quality
            control.
          </p>

          <motion.div
            className="inline-block"
            animate={reduce ? undefined : { scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            whileHover={reduce ? undefined : { scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link className="btn group !inline-flex items-center gap-2" to="/about/who-we-are">
              Discover Real Stone
              <span aria-hidden="true" className="transition-transform group-hover:translate-x-2">
                →
              </span>
            </Link>
          </motion.div>
        </Reveal>
      </div>
    </section>
  );
}