import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export function FloatingTools() {
  const [chatOpen, setChatOpen] = useState(false);
  const [notice, setNotice] = useState("");
  const isRegistrationPage = useLocation().pathname === "/register";

  return (
    <>
      <div
        className={`fixed bottom-6 right-5 z-40 flex-col items-end gap-3 ${isRegistrationPage ? "hidden sm:flex" : "flex"}`}
      >
        <button
          className="grid h-12 w-12 place-items-center rounded-full bg-maroon-800 text-white shadow-lg transition hover:scale-105"
          aria-label="Call support"
          onClick={() => setNotice("Call support at +880 9606 665555")}
        >
          <Phone size={18} />
        </button>
        <a
          className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-3 text-xs font-bold text-maroon-950 shadow-lg"
          href="tel:+8809606665555"
        >
          <Phone size={15} /> Voice Call
        </a>
        <button
          className="relative grid h-12 w-12 place-items-center rounded-full bg-gold-500 text-ink shadow-lg transition hover:scale-105"
          aria-label={chatOpen ? "Close chat" : "Open chat"}
          aria-expanded={chatOpen}
          onClick={() => setChatOpen((open) => !open)}
        >
          <MessageCircle size={17} />
          <span className="absolute -right-0.5 -top-0.5 grid h-5 w-5 place-items-center rounded-full bg-danger-text text-[10px] font-bold text-white">
            1
          </span>
        </button>
        {notice && (
          <div
            className="flex items-center gap-3 rounded-lg bg-white p-3 text-xs text-ink shadow-xl"
            role="status"
          >
            {notice}
            <button onClick={() => setNotice("")} aria-label="Dismiss">
              <X size={13} />
            </button>
          </div>
        )}
      </div>
      {chatOpen && (
        <section
          className={`fixed bottom-24 right-5 z-40 w-[min(340px,calc(100%-40px))] overflow-hidden rounded-xl border border-line bg-white shadow-2xl ${isRegistrationPage ? "hidden sm:block" : ""}`}
          aria-label="ShahiGhotok.com support chat"
        >
          <div className="flex items-center justify-between bg-maroon-950 p-4 text-xs font-bold text-white">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-success-text" />{" "}
              ShahiGhotok.com Support
            </span>
            <button aria-label="Close chat" onClick={() => setChatOpen(false)}>
              <X size={17} />
            </button>
          </div>
          <div className="p-4">
            <p className="rounded-lg bg-surface-warm p-3 text-xs leading-relaxed text-ink">
              Assalamu Alaikum! Welcome to ShahiGhotok.com. How can we help you
              today?
            </p>
            <small className="text-[9px] text-muted">
              Support team · just now
            </small>
            <Link
              to="/contact-us"
              className="mt-4 flex items-center justify-between rounded-lg bg-maroon-800 p-3 text-xs font-bold text-white"
              onClick={() => setChatOpen(false)}
            >
              Contact our team <ArrowRight size={14} />
            </Link>
          </div>
        </section>
      )}
      <button
        className="fixed bottom-6 left-5 z-40 grid h-10 w-10 place-items-center rounded-full bg-maroon-950 text-white shadow-lg"
        aria-label="Scroll back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUpRight size={20} />
      </button>
    </>
  );
}
