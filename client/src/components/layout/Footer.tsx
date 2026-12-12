import { Link } from "react-router-dom";

const footerColumns = [
  {
    title: "Service & Support",
    links: [
      ["Contact Us", "/contact-us"],
      ["How to Use", "/quick-tour"],
      ["Instant FAQ", "/contact-us"],
      ["Additional Service", "/packages"],
    ],
  },
  {
    title: "Members Area",
    links: [
      ["Partner Search", "/#search"],
      ["Service Packages", "/packages"],
      ["Package Compare", "/packages#compare"],
      ["Success Story", "/#success-stories"],
    ],
  },
  {
    title: "Terms of Service",
    links: [
      ["About Us", "/quick-tour"],
      ["Privacy Policy", "/contact-us"],
      ["Terms & Condition", "/contact-us"],
      ["Site Map", "/"],
    ],
  },
  {
    title: "Need Help?",
    links: [
      ["Call for Help", "/contact-us"],
      ["Quick Tour", "/quick-tour"],
      ["Registration", "/register"],
      ["Contact Us", "/contact-us"],
    ],
  },
];

const socials = [
  ["f", "https://www.facebook.com/bibahabddotcom", "Facebook"],
  ["◎", "https://www.instagram.com/bibahabd", "Instagram"],
  ["▶", "https://www.youtube.com/user/bibahabddotcom", "YouTube"],
  ["in", "https://www.linkedin.com/company/bibahabd-com", "LinkedIn"],
];

export function Footer() {
  return (
    <>
      <footer className="bg-maroon-950 text-white">
        <div className="mx-auto grid w-[calc(100%-70px)] max-w-480 gap-8 py-12 md:grid-cols-4">
          {footerColumns.map((column) => (
            <div key={column.title} className="flex flex-col items-start gap-3">
              <h3 className="mb-1 text-xs font-bold text-white">
                {column.title}
              </h3>
              {column.links.map(([label, href]) => (
                <Link
                  className="text-[10px] text-white/70 transition hover:text-gold-500"
                  key={label}
                  to={href}
                >
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex min-h-14.75 w-[calc(100%-70px)] max-w-310 flex-col items-center justify-between gap-5 text-[9px] text-white/70 md:flex-row">
            <span>
              © 2007 - {new Date().getFullYear()} ShahiGhotok.com all rights
              reserved.
            </span>
            <div className="flex gap-2" aria-label="Social links">
              {socials.map(([label, href, name]) => (
                <a
                  className="grid h-8 w-8 place-items-center rounded-full border border-white/25 text-[10px] font-bold transition hover:border-gold-500 hover:text-gold-500"
                  key={name}
                  href={href}
                  aria-label={name}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
