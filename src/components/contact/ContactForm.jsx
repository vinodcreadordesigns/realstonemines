import { useEffect, useState } from "react";
import { contact, faqs } from "../../data/siteData";
import { FAQ, H } from "../common/ui";
import { Intro } from "../common/Blocks";
const fields = [
  ["name", "Full Name"],
  ["email", "Email", "email"],
  ["mobile", "Mobile", "tel"],
  ["company", "Company"],
  ["service", "Service Required"],
  ["location", "Project Location"],
  ["quantity", "Estimated Quantity (m³ or tonnes)"],
];
const E = import.meta.env;
const cookies = () => {
  try {
    return localStorage.getItem("cookies");
  } catch {
    return null;
  }
};
const QuarryMark = () => (
  <svg
    viewBox="0 0 320 220"
    aria-hidden="true"
    className="w-full text-black opacity-20 pointer-events-none"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M0 95 45 45l30 28 50-58 45 55 32-30 55 60 30-22 33 35" />
    <path d="M0 120h55l12 15h50l12 15h40M320 110h-60l-12 17h-45l-10 15h-30" />
    <path d="M14 190 96 112l9 9-78 69M96 100h34l-7 22h-20ZM106 122v30M122 122v30M42 165v25M68 140v50" />
    <path d="M122 150h112l-10 36h-90ZM132 150l14-14 16 7 18-15 20 13 14-6 12 15M148 156v24M172 156v24M196 156v24" />
    <path d="M240 152h34l24 26v15h-58ZM249 160h22l14 16h-36ZM126 193h180" />
    {[154, 188, 272].map((x) => (
      <g key={x}>
        <circle cx={x} cy="199" r="15" fill="#fff" />
        <circle cx={x} cy="199" r="5" />
      </g>
    ))}
    <path d="M0 216h320" />
  </svg>
);
export default function ContactForm({ quote }) {
  const [v, setV] = useState({}),
    [st, setSt] = useState(""),
    title = quote ? "Get a Quote" : "Contact Us";
  const [, refresh] = useState(0);
  useEffect(() => {
    const f = () => refresh((n) => n + 1);
    addEventListener("cookie-saved", f);
    return () => removeEventListener("cookie-saved", f);
  }, []);
  useEffect(() => {
    document.title = title + " | Real Stone";
  }, [title]);
  const text = () =>
    [...fields, ["message", "Message"]]
      .map(([k, l]) => `${l}: ${v[k] || "-"}`)
      .join("\n");
  const set = (k) => (e) => setV({ ...v, [k]: e.target.value });
  async function send(e) {
    e.preventDefault();
    if (!/^[+\d\s-]{10,15}$/.test(v.mobile)) {
      setSt("Enter a valid mobile number.");
      return;
    }
    if (e.nativeEvent.submitter.value === "wa") {
      open(
        `https://wa.me/${contact.wa}?text=${encodeURIComponent(text())}`,
        "_blank",
      );
      setSt("WhatsApp opened. Press send there to deliver your enquiry.");
      return;
    }
    if (!E.VITE_EMAILJS_SERVICE_ID) {
      location.href = `mailto:${contact.email}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(text())}`;
      setSt(
        "Opening your email app. Press send there to deliver your enquiry.",
      );
      return;
    }
    setSt("Sending…");
    try {
      const r = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: E.VITE_EMAILJS_SERVICE_ID,
          template_id: E.VITE_EMAILJS_TEMPLATE_ID,
          user_id: E.VITE_EMAILJS_PUBLIC_KEY,
          template_params: { ...v, details: text() },
        }),
      });
      if (!r.ok) throw 0;
      setSt("Enquiry sent. We will contact you.");
      setV({});
    } catch {
      setSt("The email was not sent. Please use WhatsApp or call us.");
    }
  }
  return (
    <>
      <Intro
        title={title}
        lead="Please do disturb"
        text="We’re happy to help you."
      />
      <section className="wrap py-12 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <form onSubmit={send} className="grid gap-4 sm:grid-cols-2 h-fit">
          {fields.map(([k, l, t]) => (
            <label key={k} className="text-sm font-bold">
              {l}
              <input
                className="field mt-1"
                type={t || "text"}
                required={["name", "email", "mobile"].includes(k)}
                value={v[k] || ""}
                onChange={set(k)}
              />
            </label>
          ))}
          <label className="sm:col-span-2 text-sm font-bold">
            Message
            <textarea
              rows="4"
              required
              className="field mt-1"
              value={v.message || ""}
              onChange={set("message")}
            />
          </label>
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <button className="btn" value="mail">
              Send by email
            </button>
            <button className="btn btn2" value="wa">
              Send on WhatsApp
            </button>
          </div>
          <p role="status" className="sm:col-span-2 font-bold text-deep">
            {st}
          </p>
        </form>
        <aside className="h-fit">
          <div className="rounded-3xl border border-mist border-t-4 border-t-blue bg-white p-7 shadow-xl">
            <h3 className="text-2xl">{contact.name}</h3>
            <p className="text-sm font-bold text-blue">{contact.role}</p>
            <ul className="mt-5 space-y-4">
              <li className="flex gap-3">
                <span aria-hidden="true">📞</span>
                <a className="hover:text-blue" href={`tel:+${contact.wa}`}>
                  {contact.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true">✉️</span>
                <a
                  className="min-w-0 break-all hover:text-blue"
                  href={`mailto:${contact.email}`}
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <span aria-hidden="true">📍</span>
                <p>{contact.address}</p>
              </li>
            </ul>
          </div>
          <div className="mt-6 px-2">
            <QuarryMark />
          </div>
        </aside>
      </section>
      {!quote && (
        <section className="wrap">
          {cookies() !== "all" ? (
            <button
              type="button"
              className="btn btn2"
              onClick={() => dispatchEvent(new Event("cookie-settings"))}
            >
              Accept cookies to see the map
            </button>
          ) : (
            <iframe
              title="Office location"
              loading="lazy"
              className="w-full h-80 rounded-3xl"
              src={`https://www.google.com/maps?q=${encodeURIComponent(contact.address)}&output=embed`}
            />
          )}
          <div className="mt-10">
            <H>Questions</H>
            <FAQ items={faqs} />
          </div>
        </section>
      )}
    </>
  );
}