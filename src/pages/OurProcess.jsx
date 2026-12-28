import { motion, MotionConfig } from "framer-motion";
import { Page } from "../components/common/Blocks";
import { Process } from "../components/common/ui";

const TESTS = [
  "Slump Test",
  "Cube Compression Test",
  "Cement Testing",
  "Aggregate Testing",
  "Water Quality Testing",
  "Mix Design Verification",
];
const STANDARDS = ["IS 456", "IS 10262", "IS 383", "IS 1199", "IS 516"];

const list = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const item = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
const flip = { hidden: { opacity: 0, rotateX: -70, y: 50 }, show: { opacity: 1, rotateX: 0, y: 0, transition: { duration: 0.7 } } };
const line = { hidden: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.8 } } };
const inView = { variants: list, initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.2 } };

const rise = { initial: { opacity: 0, y: 60 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.3 }, transition: { duration: 0.8, ease: "easeOut" } };

function LaboratoryTesting() {
  return (
    <MotionConfig reducedMotion="user">
      <section className="wrap py-16">
        <motion.div className="text-center" {...inView}>
          <motion.h2 className="text-3xl text-neutral-900 md:text-5xl" aria-label="Laboratory Testing">
            {"Laboratory Testing".split(" ").map((word) => (
              <motion.span key={word} variants={item} className="mr-3 inline-block last:mr-0">
                {word}
              </motion.span>
            ))}
          </motion.h2>
          <motion.div variants={line} className="mx-auto mt-4 h-1 w-28 rounded bg-[#064c76]" />
        </motion.div>

        <motion.ul className="mt-10 grid gap-4 [perspective:1000px] sm:grid-cols-2 lg:grid-cols-3" {...inView}>
          {TESTS.map((name, i) => (
            <motion.li key={name} variants={flip}>
              <motion.div
                whileHover={{ y: -10, scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 300, damping: 18 }}
                className="group relative h-full overflow-hidden rounded-2xl border border-neutral-200 bg-white p-7 shadow-sm"
              >
                <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-[#064c76] transition-transform duration-500 group-hover:scale-y-100" />
                <motion.span
                  aria-hidden="true"
                  className="relative grid h-12 w-12 place-items-center rounded-full border-2 border-[#064c76] bg-white font-bold text-[#064c76]"
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 2.4, delay: i * 0.25, repeat: Infinity, ease: "easeInOut" }}
                >
                  {String(i + 1).padStart(2, "0")}
                </motion.span>
                <p className="relative mt-5 text-xl font-semibold text-neutral-800 transition-colors group-hover:text-white">{name}</p>
              </motion.div>
            </motion.li>
          ))}
        </motion.ul>

        {/* Standards */}
        <motion.div {...rise} className="mt-8 rounded-3xl bg-[#064c76] p-6 text-center text-white md:p-10">
          <h3 className="!text-white text-2xl">Standards Followed</h3>
          <motion.ul className="mt-6 flex flex-wrap justify-center gap-4" {...inView}>
            {STANDARDS.map((s) => (
              <motion.li key={s} variants={item}>
                <div className="rounded-full border border-white/30 bg-white/10 px-7 py-3 text-lg font-bold transition-colors hover:bg-white hover:text-[#064c76]">
                  {s}
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Procurement to delivery */}
        <motion.div {...rise} className="mx-auto mt-14 max-w-3xl text-center">
          <p className="text-xl font-semibold text-neutral-800 md:text-3xl">
            Quality is monitored from raw material procurement to final delivery.
          </p>
          <div className="relative mt-8 h-1 rounded bg-neutral-200">
            <motion.div
              className="h-full origin-left rounded bg-[#064c76]"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 2, ease: "easeInOut" }}
            />
          </div>
          <div className="mt-3 flex justify-between gap-4 text-sm font-semibold text-neutral-600">
            <span>Raw material procurement</span>
            <span>Final delivery</span>
          </div>
        </motion.div>
      </section>
    </MotionConfig>
  );
}

export default function OurProcess() {
  return (
    <Page
      title="Our Process"
      lead="From plant to project"
      text="Eight steps from raw material to customer satisfaction."
    >
      <Process />
      <LaboratoryTesting />
    </Page>
  );
}