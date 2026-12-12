import { useEffect, useRef, useState } from "react";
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
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const location = useLocation();
  const onHome = location.pathname === "/";
  const closeMenus = () => {
    setMenuOpen(false);
    setHelpOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setHelpOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!menuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    navRef.current?.querySelector<HTMLElement>("a, button")?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setHelpOpen(false);
        return;
      }

      if (event.key !== "Tab") return;

      const focusableItems = Array.from(
        navRef.current?.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled])',
        ) ?? [],
      ).filter((item) => item.getClientRects().length > 0);
      const firstItem = focusableItems[0];
      const lastItem = focusableItems[focusableItems.length - 1];
      const menuButton = menuButtonRef.current;

      if (!firstItem || !lastItem || !menuButton) return;

      if (event.shiftKey && document.activeElement === firstItem) {
        event.preventDefault();
        menuButton.focus();
      } else if (
        event.shiftKey &&
        document.activeElement === menuButton
      ) {
        event.preventDefault();
        lastItem.focus();
      } else if (!event.shiftKey && document.activeElement === menuButton) {
        event.preventDefault();
        firstItem.focus();
      } else if (!event.shiftKey && document.activeElement === lastItem) {
        event.preventDefault();
        menuButton.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      menuButtonRef.current?.focus();
    };
  }, [menuOpen]);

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
          }`}
      >
        <div className="mx-auto flex h-full w-[calc(100%-40px)] max-w-480 items-center justify-between gap-6 md:w-[calc(100%-70px)]">
          <Link
            className="relative z-[70] flex h-12 w-47.5 shrink-0 items-center py-1 sm:w-52.5 lg:w-60"
            to="/"
            aria-label="ShahiGhotok.com home"
            tabIndex={menuOpen ? -1 : undefined}
          >
            <img
              className="block h-full w-full object-contain object-left"
              src={siteLogo}
              alt="ShahiGhotok.com"
            />
          </Link>

          {menuOpen && (
            <button
              className="fixed inset-0 z-[55] bg-black/55 lg:hidden"
              type="button"
              aria-label="Close navigation menu"
              tabIndex={-1}
              onClick={closeMenus}
            />
          )}
          <button
            ref={menuButtonRef}
            className="relative z-[70] flex h-10 w-10 items-center justify-center rounded-full border border-gold-500/65 bg-maroon-950/35 text-white transition-colors hover:border-gold-300 hover:text-gold-300 lg:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => {
              if (menuOpen) setHelpOpen(false);
              setMenuOpen((open) => !open);
            }}
          >
            {menuOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
          <nav
            ref={navRef}
            id="primary-navigation"
            className={`mobile-navigation fixed inset-y-0 right-0 z-[60] flex h-dvh w-[min(82vw,22rem)] flex-col items-stretch gap-0 overflow-y-auto border-l border-white/10 bg-maroon-950 px-6 pb-8 pt-20 shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${menuOpen ? "visible translate-x-0" : "invisible translate-x-full pointer-events-none"} lg:visible lg:static lg:z-auto lg:h-auto lg:w-full lg:translate-x-0 lg:flex-row lg:items-center lg:justify-end lg:gap-[clamp(17px,2.4vw,36px)] lg:overflow-visible lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none lg:transition-none lg:pointer-events-auto`}
            aria-label="Main navigation"
          >
            <NavLink
              className="mobile-navigation-link rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
              to="/quick-tour"
              onClick={closeMenus}
            >
              PROCESS
            </NavLink>
            <NavLink
              className="mobile-navigation-link rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
              to="/packages"
              onClick={closeMenus}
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
              className="mobile-navigation-link rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
              to="/contact-us"
              onClick={closeMenus}
            >
              APPOINTMENT
            </NavLink>
            <div className="mobile-navigation-help relative w-full lg:w-auto">
              <button
                type="button"
                className="mobile-navigation-link flex items-center gap-2 rounded px-3 py-2 text-xs font-bold text-white/90 hover:text-gold-500"
                aria-expanded={helpOpen}
                aria-controls="mobile-help-links"
                onClick={() => setHelpOpen((open) => !open)}
              >
                HELP{" "}
                <ChevronDown
                  size={13}
                  className={`transition-transform duration-200 ${helpOpen ? "rotate-180" : ""}`}
                />
              </button>
              <div
                id="mobile-help-links"
                className={`mobile-navigation-help-menu ${helpOpen ? "visible translate-y-0 opacity-100" : "hidden invisible translate-y-2 opacity-0"} flex-col lg:absolute lg:left-0 lg:top-full lg:z-50 lg:mt-2 lg:flex lg:w-52 lg:rounded-lg lg:border lg:border-line-light lg:bg-white lg:p-2 lg:text-ink lg:shadow-xl lg:transition lg:duration-200 lg:ease-out lg:left-auto`}
              >
                <Link
                  className="mobile-navigation-help-link flex items-center gap-2.5 rounded-md p-3 text-xs hover:bg-surface-warm"
                  to="/contact-us"
                  onClick={closeMenus}
                >
                  <CircleHelp size={15} /> Contact Us
                </Link>
                <Link
                  className="mobile-navigation-help-link flex items-center gap-2.5 rounded-md p-3 text-xs hover:bg-surface-warm"
                  to="/quick-tour"
                  onClick={closeMenus}
                >
                  <Sparkles size={15} /> Quick Tour
                </Link>
                <Link
                  className="mobile-navigation-help-link flex items-center gap-2.5 rounded-md p-3 text-xs hover:bg-surface-warm"
                  to="/register"
                  onClick={closeMenus}
                >
                  <UserRound size={15} /> Registration Help
                </Link>
              </div>
            </div>
            <Link
              className="mobile-navigation-login inline-flex h-9.75 items-center justify-center gap-2 rounded-full border border-white/60 px-4 text-xs font-bold"
              to="/register?mode=login"
              onClick={closeMenus}
            >
              MEMBER LOGIN <ArrowRight size={13} />
            </Link>
            <Link
              className="mobile-navigation-home grid h-9.5 w-9.5 place-items-center rounded-full border border-white/60"
              aria-label="Home"
              to="/"
              onClick={closeMenus}
            >
              <Home size={17} />
            </Link>
          </nav>
        </div>
      </header>
    </>
  );
}
