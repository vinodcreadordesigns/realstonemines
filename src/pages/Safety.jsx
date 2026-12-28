import { motion, MotionConfig } from "framer-motion";
import { Page } from "../components/common/Blocks";

const BLOCKS = [
  {
    title: "Safety",
    note: "Protecting our people and everyone on site.",
    items: ["PPE Compliance", "Regular Equipment Inspection", "Safe Loading Procedures", "Driver Safety Training", "Site Safety Protocols"],
  },
  {
    title: "Sustainability",
    note: "Environmentally responsible manufacturing.",
    items: ["Reduced Construction Waste", "Controlled Water Usage", "Dust Suppression Systems", "Energy Efficient Plant", "Optimized Cement Consumption", "Lower Carbon Footprint"],
  },
];

const list = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, x: 60 }, show: { opacity: 1, x: 0 } };

// Safety tools line art (24x24): [name, drawing, position]
const TOOLS = [
  ["helmet", "M2 18h20M4 18v-3a8 8 0 0 1 16 0v3M9.5 8V4h5v4M2 18v2h20v-2", "left-[3%] top-[12%] w-40 md:w-64"],
  ["vest", "M8 2L3 6v16h18V6l-5-4l-4 8zM3 15h18M3 18h18", "right-[4%] top-[8%] w-32 md:w-52"],
  ["goggles", "M2 10q5-3 10 0q5-3 10 0v4q-2 4-6 3l-4-3l-4 3q-4 1-6-3z", "left-[38%] top-[36%] w-36 md:w-56"],
  ["cone", "M10 3h4l5 16H5zM2 19h20v2H2zM8.5 9h7M7 14h10", "left-[6%] bottom-[8%] w-28 md:w-48"],
  ["extinguisher", "M9 9q0-2 3-2t3 2v13H9zM11 7V4h2v3M11 4H7M13 4h4M7 4q-3 2-2 7M9 13h6", "right-[8%] bottom-[10%] w-28 md:w-48"],
  ["glove", "M7 21v-5l-4-5q1-2 3 0l2 2V4q1-2 2 0v7V3q1-2 2 0v8V4q1-2 2 0v8V7q1-2 2 0v9l-2 5z", "right-[32%] bottom-[4%] hidden w-40 md:block"],
];

export default function Safety() {
  return (
    <Page
      title="Safety and Sustainability"
      lead="Building responsibly"
      text="We believe in environmentally responsible manufacturing."
    >
      <MotionConfig reducedMotion="user">
        <div className="relative isolate">
          {/* Watermark stays on screen while the page scrolls */}
          <div aria-hidden="true" className="pointer-events-none sticky top-0 -z-10 -mb-[100vh] h-screen overflow-hidden text-neutral-900 opacity-[0.07]">
            {TOOLS.map(([name, d, position]) => (
              <svg key={name} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.6" strokeLinecap="round" strokeLinejoin="round" className={`absolute aspect-square ${position}`}>
                <path d={d} />
              </svg>
            ))}
          </div>

        <div className="wrap overflow-x-clip py-12">
          {BLOCKS.map((b) => (
            <section key={b.title} className="grid gap-8 border-t border-neutral-200 py-12 md:grid-cols-[1fr_1.6fr] md:gap-14">
              <motion.div
                className="self-start md:sticky md:top-28"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-4xl text-neutral-900 lg:text-5xl">{b.title}</h2>
                <p className="mt-3 max-w-xs text-neutral-600">{b.note}</p>
                <motion.div
                  className="mt-5 h-1 w-24 origin-left bg-[#064c76]"
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                />
              </motion.div>

              <motion.ol variants={list} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.15 }}>
                {b.items.map((name, i) => (
                  <motion.li key={name} variants={item} className="group relative border-b border-neutral-200">
                    <div className="flex items-center gap-5 py-5 transition-transform duration-300 group-hover:translate-x-3 md:py-6">
                      <span aria-hidden="true" className="w-14 shrink-0 text-3xl font-bold text-neutral-300 transition-colors group-hover:text-[#064c76] md:text-4xl">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-lg font-semibold text-neutral-800 md:text-2xl">{name}</span>
                      <span aria-hidden="true" className="text-2xl text-[#064c76] opacity-0 transition-opacity group-hover:opacity-100">→</span>
                    </div>
                    <span className="absolute -bottom-px left-0 h-0.5 w-0 bg-[#064c76] transition-all duration-500 group-hover:w-full" />
                  </motion.li>
                ))}
              </motion.ol>
            </section>
          ))}
        </div>
        </div>
      </MotionConfig>
    </Page>
  );
}