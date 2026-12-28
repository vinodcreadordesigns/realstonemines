import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav, contact } from "../../data/siteData";

const find = (re) =>
  nav.find(([n]) => re.test(n)) ||
  nav.flatMap(([, t]) => (Array.isArray(t) ? t : [])).find(([n]) => re.test(n));

const safetyItem = find(/safety/i);
const contactItem = find(/contact/i);
const moved = (item) => item === safetyItem || item === contactItem;

const rest = nav
  .filter((item) => !moved(item))
  .map(([n, t]) => [n, Array.isArray(t) ? t.filter((c) => !moved(c)) : t]);

const isTop = ([n]) => /gallery|process/i.test(n);

// upar: Process, Gallery, Safety
const topItems = [...rest.filter(isTop), safetyItem].filter(Boolean);
// neeche: baaki menu, aur aakhir mein Contact
const mainItems = [...rest.filter((item) => !isTop(item)), contactItem].filter(Boolean);

const link = ({ isActive }) =>
  `block py-3 xl:py-1 whitespace-nowrap hover:text-blue ${
    isActive ? "text-blue" : "text-gray-900"
  }`;

function Dropdown({ name, items }) {
  const [show, setShow] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setShow(false), [pathname]);

  // hover sirf mouse ke liye; touch par tap se khulta hai
  const hover = (value) => (e) => e.pointerType === "mouse" && setShow(value);

  return (
    <div
      className="relative"
      onPointerEnter={hover(true)}
      onPointerLeave={hover(false)}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setShow(false)}
      onKeyDown={(e) => e.key === "Escape" && setShow(false)}
    >
      <button
        type="button"
        aria-expanded={show}
        onClick={(e) => setShow((v) => (e.nativeEvent.pointerType === "mouse" ? true : !v))}
        className="flex w-full xl:w-auto items-center justify-between gap-1 py-3 xl:py-1 whitespace-nowrap hover:text-blue"
      >
        {name}
        <span aria-hidden="true" className={`inline-block text-lg leading-none transition-transform duration-300 ${show ? "rotate-45" : ""}`}>
          +
        </span>
      </button>
      <div
        className={`z-50 px-4 transition-all xl:absolute xl:right-0 xl:block xl:min-w-[15rem] xl:rounded-lg xl:border xl:border-mist xl:bg-white xl:py-2 xl:shadow-xl ${
          show ? "block xl:visible xl:opacity-100" : "hidden xl:invisible xl:opacity-0"
        }`}
      >
        {items.map(([x, u]) => (
          <NavLink key={u} to={u} className={link} onClick={() => setShow(false)}>
            {x}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

const renderItem = ([n, t]) =>
  typeof t === "string" ? (
    <NavLink key={n} to={t} className={link}>
      {n}
    </NavLink>
  ) : (
    <Dropdown key={n} name={n} items={t} />
  );

function Contacts() {
  return (
    <>
      <a
        href={`tel:${contact.phone.replace(/\s/g, "")}`}
        className="block py-2 xl:py-0 whitespace-nowrap hover:text-blue"
      >
        📞 {contact.phone}
      </a>
      <a
        href={`mailto:${contact.email}`}
        className="block py-2 xl:py-0 break-all hover:text-blue"
      >
        ✉ {contact.email}
      </a>
    </>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  useEffect(() => setOpen(false), [pathname]);

  return (
    <header
      className="sticky top-0 z-40 bg-white border-b border-mist shadow-sm text-base font-semibold text-gray-900"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-5 h-20 xl:h-[88px] flex items-center justify-between gap-6">
        <Link to="/" className="shrink-0">
          <img src="/img/logo.png" alt="Real Stone" className="h-10 sm:h-12" />
        </Link>

        {/* Navbar icon: mobile aur tablet */}
        <button
          type="button"
          className="xl:hidden p-2 -mr-2"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d={open ? "M6 6l12 12M18 6L6 18" : "M3 6h18M3 12h18M3 18h18"} />
          </svg>
        </button>

        <nav
          onClick={(e) => e.target.closest("a") && setOpen(false)}
          className={`${open ? "flex" : "hidden"} flex-col absolute top-full inset-x-0 bg-white border-b border-mist shadow-lg px-5 py-3 max-h-[calc(100dvh-5rem)] overflow-y-auto xl:static xl:flex xl:items-end xl:border-0 xl:shadow-none xl:p-0 xl:max-h-none xl:overflow-visible`}
        >
          {/* Desktop par upar wali line, mobile par neeche */}
          <div className="order-2 xl:order-none mt-3 pt-3 border-t border-mist xl:mt-0 xl:pt-0 xl:border-t-0 xl:flex items-center gap-6 text-sm xl:pb-1 xl:mb-1 xl:border-b">
            {topItems.map(renderItem)}
            <Contacts />
          </div>

          {/* Main menu */}
          <div className="order-1 xl:order-none xl:flex items-center gap-6">
            {mainItems.map(renderItem)}
            <Link to="/get-a-quote" className="btn mt-3 xl:mt-0 !flex justify-center !px-5 !py-2 xl:!py-1.5 whitespace-nowrap">
              Get a Quote
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}