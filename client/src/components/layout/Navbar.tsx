import { useEffect, useState } from "react";
import {
  ArrowRight,
  ChevronDown,
  CircleHelp,
  Home,
  Menu,
  Sparkles,
  UserRound,
  X,
} from "lucide-react";
import { Link, NavLink, useLocation } from "react-router-dom";

const siteLogo = "/images/shahighotok_nav.svg";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [scrolled, setScrolled] = useState(window.scrollY > 24);
  const location = useLocation();
  const onHome = location.pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setHelpOpen(false);
  }, [location.pathname, location.search]);

  return (
    <>
      <header
        className={`z-50 h-17.5 text-white transition-all duration-300 ${onHome
          ? scrolled
            ? "fixed left-0 right-0 top-0 bg-maroon-950/75 backdrop-blur-md shadow-lg"
            : "absolute left-0 right-0 top-0 bg-linear-to-b from-black/50 to-transparent"
          : scrolled
            ? "sticky top-0 bg-maroon-950/75 backdrop-blur-md shadow-lg"
            : "sticky top-0 bg-maroon-950 shadow-lg"
          } ${menuOpen ? "bg-maroon-950/95 backdrop-blur-md" : ""}`}
      >
        <div className="mx-auto flex h-full w-[calc(100%-40px)] max-w-480 items-center justify-between gap-6 md:w-[calc(100%-70px)]">
          <Link
            className="flex h-12 w-47.5 shrink-0 items-center py-1 sm:w-52.5 lg:w-60"
            to="/"
            aria-label="ShahiGhotok.com home"
          >
            <img
              className="block h-full w-full object-contain object-left"
              src={siteLogo}
              alt="ShahiGhotok.com"
            />
          </Link>

          <button
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-transparent lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav
            className={`${menuOpen
              ? "absolute left-0 right-0 top-20.5 flex flex-col items-stretch gap-1 bg-maroon-950 p-5 shadow-lg"
              : "hidden"
              } lg:static lg:flex lg:w-full lg:flex-row lg:items-center lg:justify-end lg:gap-[clamp(17px,2.4vw,36px)] lg:bg-transparent lg:p-0 lg:shadow-none`}
            aria-label="Main navigation"
          >
            <NavLink
              className="rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
              to="/quick-tour"
              onClick={() => setMenuOpen(false)}
            >
              PROCESS
            </NavLink>
            <NavLink
              className="rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
              to="/packages"
              onClick={() => setMenuOpen(false)}
            >
              MEMBERSHIP
            </NavLink>
            {/* <Link
              className="rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
              to="/#search"
              onClick={() => setMenuOpen(false)}
            >
              SEARCH
            </Link> */}
            <NavLink
              className="rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
              to="/contact-us"
              onClick={() => setMenuOpen(false)}
            >
              APPOINTMENT
            </NavLink>
            <div className="relative">
              <button
                type="button"
                className="flex items-center gap-2 rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
                aria-expanded={helpOpen}
                onClick={() => setHelpOpen((open) => !open)}
              >
                HELP{" "}
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${helpOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                className={`${helpOpen
                  ? "visible translate-y-0 opacity-100"
                  : "invisible translate-y-2 opacity-0"
                  } absolute left-0 top-full z-50 mt-2 w-52 rounded-lg border border-line-light bg-white p-2 text-ink shadow-xl transition lg:left-auto`}
              >
                <Link
                  className="flex items-center gap-2.5 rounded-md p-3 text-xs hover:bg-surface-warm"
                  to="/contact-us"
                  onClick={() => setHelpOpen(false)}
                >
                  <CircleHelp size={15} /> Contact Us
                </Link>
                <Link
                  className="flex items-center gap-2.5 rounded-md p-3 text-xs hover:bg-surface-warm"
                  to="/quick-tour"
                  onClick={() => setHelpOpen(false)}
                >
                  <Sparkles size={15} /> Quick Tour
                </Link>
                <Link
                  className="flex items-center gap-2.5 rounded-md p-3 text-xs hover:bg-surface-warm"
                  to="/register"
                  onClick={() => setHelpOpen(false)}
                >
                  <UserRound size={15} /> Registration Help
                </Link>
              </div>
            </div>
            <Link
              className="inline-flex h-9.75 items-center justify-center gap-2 rounded-full border border-white/60 px-4 text-xs font-bold"
              to="/register?mode=login"
              onClick={() => setMenuOpen(false)}
            >
              MEMBER LOGIN <ArrowRight size={13} />
            </Link>
            <Link
              className="grid h-9.5 w-9.5 place-items-center rounded-full border border-white/60"
              aria-label="Home"
              to="/"
            >
              <Home size={17} />
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
