import { useState, type FormEvent } from "react";
import { useMutation } from "@tanstack/react-query";
import {
  ArrowRight,
  BadgeCheck,
  CalendarDays,
  Check,
  CircleHelp,
  Crown,
  Heart,
  HeartHandshake,
  LockKeyhole,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumb } from "../components/layout/Breadcrumb";
import { Button, buttonClasses as buttonStyles } from "../components/ui/Button";
import { sendContactMessage, type ContactMessage } from "../lib/api";

const officeLocations = [
  {
    title: "Dhaka Head Office",
    address:
      "House # 02 (3rd Floor), Block: G, South Banasree Main Road, Khilgaon, Dhaka",
    phone: "+8801922115555",
  },
  {
    title: "Dhanmondi Office",
    address: "27 Shaptak Square, Plot 380, Road 27, Dhanmondi, Dhaka",
    phone: "+8801970349144",
  },
  {
    title: "Banani Office",
    address: "Abedin Tower (Level 9), 35 Road No. 17, Banani C/A, Dhaka",
    phone: "+8801941012121",
  },
  {
    title: "Chattogram Office",
    address: "Idris Tower, Road No. 1, Suvarna Residential Area, Chattogram",
    phone: "+8801818006223",
  },
];

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const mutation = useMutation({
    mutationFn: (payload: ContactMessage) => sendContactMessage(payload),
    onSuccess: () => setSent(true),
  });
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    mutation.mutate({
      name: String(form.get("name")),
      email: String(form.get("email")),
      phone: String(form.get("phone")),
      topic: String(form.get("topic")),
      message: String(form.get("message")),
    });
  };
  return (
    <>
      <main className="subpage contact-page">
        <Breadcrumb title="Contact Us" />
        <section className="contact-hero relative overflow-hidden bg-maroon-950 py-20 text-white">
          <div className="contact-orb orb-one" />
          <div className="contact-orb orb-two" />
          <div className="page-container page-container-inset grid items-center gap-12 lg:grid-cols-2">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/55 bg-white/5 px-4 py-2 text-[10px] font-bold text-gold-500">
                <MessageCircle size={13} /> ShahiGhotok.com Support Center
              </span>
              <h2 className="my-6 font-bondwell-serif text-[clamp(42px,5vw,66px)] font-bold leading-tight">
                Let's Start a<br />
                <em className="text-gold-500">Conversation</em>
              </h2>
              <h3 className="mb-3 text-lg font-semibold">
                We're Here to Help You Find the Answers You Need.
              </h3>
              <p className="max-w-xl text-sm leading-7 text-white/80">
                Whether you have questions about registration, membership,
                profile verification or matchmaking, the ShahiGhotok.com team is
                ready to assist you.
              </p>
              <div className="my-6 flex flex-wrap gap-4 text-[10px] text-white/85">
                <span className="inline-flex items-center gap-1.5">
                  <UsersRound size={15} /> Dedicated Support
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={15} /> Trusted Matrimonial Service
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <LockKeyhole size={15} /> Secure & Private Assistance
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                <a
                  className={`${buttonStyles.base} ${buttonStyles.gold}`}
                  href="#contact-form"
                >
                  Send Us a Message <ArrowRight size={15} />
                </a>
                <a
                  className={`${buttonStyles.base} ${buttonStyles.outlineLight}`}
                  href="tel:+8809606665555"
                >
                  <Phone size={15} /> Call Support
                </a>
              </div>
            </div>
            <div className="mx-auto grid aspect-square w-full max-w-100 place-items-center rounded-full border border-white/10 bg-white/5">
              <div className="grid h-32 w-32 place-items-center rounded-full bg-gold-500 text-maroon-950 shadow-[0_0_0_20px_rgba(255,255,255,.04),0_0_0_42px_rgba(255,255,255,.03)]">
                <Heart size={43} />
              </div>
            </div>
          </div>
        </section>
        <section className="bg-surface-warm py-6">
          <div className="page-container page-container-inset grid gap-5 md:grid-cols-3">
            {[
              [Phone, "+(88) 0960 66 65 555", "Sat–Thu, 9:00 AM – 9:00 PM"],
              [MessageCircle, "WhatsApp Support", "+8801922115555"],
              [
                CalendarDays,
                "8 Offices Across Bangladesh",
                "Meet our consultants in person",
              ],
            ].map(([Icon, title, caption]) => {
              const ContactIcon = Icon as typeof Phone;
              return (
                <div
                  className="flex items-start gap-3 rounded-xl bg-white p-4 shadow-sm"
                  key={String(title)}
                >
                  <ContactIcon
                    className="mt-1 shrink-0 text-maroon-800"
                    size={17}
                  />
                  <span className="flex flex-col gap-1 text-xs font-semibold text-ink">
                    {String(title)}
                    <small className="text-[10px] font-normal text-muted">
                      {String(caption)}
                    </small>
                  </span>
                </div>
              );
            })}
          </div>
        </section>
        <section className="py-22.5">
          <div className="page-container page-container-inset grid items-start gap-10 lg:grid-cols-[1.08fr_.92fr]">
            <div className="scroll-mt-24" id="contact-form">
              <span className="text-[10px] font-bold tracking-[.15em] text-maroon-800">
                SEND A MESSAGE
              </span>
              <h2 className="my-3 font-bondwell-serif text-3xl font-bold text-ink">
                Tell Us How We Can Help
              </h2>
              <p className="mb-6 text-xs leading-6 text-muted">
                Fill out the form below and our support team will get back to
                you within 24 hours.
              </p>
              {sent ? (
                <div className="rounded-xl bg-surface-warm p-6 text-center text-maroon-800">
                  <Check size={22} />
                  <h3 className="font-bondwell-serif text-xl text-ink">
                    Thank you for reaching out
                  </h3>
                  <p className="text-sm text-muted">
                    Your message has been received.
                  </p>
                </div>
              ) : (
                <form
                  className="space-y-4 rounded-2xl border border-line bg-white p-5 shadow-sm [&_label]:flex [&_label]:flex-col [&_label]:gap-2 [&_label]:text-xs [&_label]:font-semibold [&_input]:h-11 [&_input]:rounded-lg [&_input]:border [&_input]:border-line [&_input]:bg-surface [&_input]:px-3 [&_input]:text-sm [&_input]:outline-none [&_input:focus]:border-maroon-800 [&_select]:h-11 [&_select]:rounded-lg [&_select]:border [&_select]:border-line [&_select]:bg-surface [&_select]:px-3 [&_select]:text-sm [&_textarea]:rounded-lg [&_textarea]:border [&_textarea]:border-line [&_textarea]:bg-surface [&_textarea]:p-3 [&_textarea]:text-sm [&_textarea]:outline-none"
                  onSubmit={handleSubmit}
                >
                  <label>
                    Your Full Name
                    <input
                      name="name"
                      required
                      placeholder="Enter your full name"
                    />
                  </label>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <label>
                      Email Address
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="Enter your email"
                      />
                    </label>
                    <label>
                      Mobile Number
                      <input
                        name="phone"
                        type="tel"
                        required
                        placeholder="+880"
                      />
                    </label>
                  </div>
                  <label>
                    Department / Topic
                    <select name="topic" required defaultValue="">
                      <option value="" disabled>
                        Select a department
                      </option>
                      <option>Profile Registration</option>
                      <option>Profile Verification</option>
                      <option>Membership & Packages</option>
                      <option>Matchmaking Support</option>
                      <option>Payment Support</option>
                      <option>Technical Support</option>
                    </select>
                  </label>
                  <label>
                    Your Message
                    <textarea
                      name="message"
                      rows={5}
                      required
                      maxLength={500}
                      placeholder="Write your message here..."
                    />
                  </label>
                  <div className="grid grid-cols-2 items-center gap-3">
                    <span className="text-xs font-semibold text-ink">
                      Security Code{" "}
                      <strong className="ml-2 rounded-md bg-surface-warm px-3 py-2 tracking-[.2em] text-maroon-800">
                        8 4 2 6
                      </strong>
                    </span>
                    <input
                      aria-label="Security code"
                      name="securityCode"
                      required
                      placeholder="Enter Code"
                      className="h-11 rounded-lg border border-line bg-surface px-3 text-sm"
                    />
                  </div>
                  {mutation.isError && (
                    <p
                      className="rounded-lg border border-danger-border bg-danger-bg p-3 text-xs font-medium text-danger-text"
                      role="alert"
                    >
                      We couldn't send your message. Please try again or call
                      +(88) 0960 66 65 555.
                    </p>
                  )}
                  <Button
                    type="submit"
                    className="w-full"
                    disabled={mutation.isPending}
                  >
                    {mutation.isPending ? "Sending…" : "Send Message"}{" "}
                    <ArrowRight size={16} />
                  </Button>
                </form>
              )}
            </div>
            <aside className="space-y-4">
              <div className="rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="text-[10px] font-bold tracking-[.15em] text-maroon-800">
                  HELP CENTER
                </span>
                <h3 className="my-3 font-bondwell-serif text-xl text-ink">
                  What Can We Help You With?
                </h3>
                <p className="mb-5 text-xs leading-6 text-muted">
                  Select a topic below and we'll guide you to the right
                  solution.
                </p>
                {[
                  [
                    "Profile Registration",
                    "Need help creating your matrimonial profile.",
                    UserRound,
                  ],
                  [
                    "Profile Verification",
                    "Questions about verification and account activation.",
                    BadgeCheck,
                  ],
                  [
                    "Membership & Packages",
                    "Understand membership benefits and service packages.",
                    Crown,
                  ],
                  [
                    "Matchmaking Support",
                    "Talk with our matchmaking team.",
                    HeartHandshake,
                  ],
                  [
                    "Payment Support",
                    "Get help with membership payments.",
                    LockKeyhole,
                  ],
                  [
                    "Technical Support",
                    "Solve login or website issues.",
                    CircleHelp,
                  ],
                ].map(([title, text, Icon]) => {
                  const HelpIcon = Icon as typeof UserRound;
                  return (
                    <Link
                      to="/contact-us#contact-form"
                      className="flex items-center gap-3 border-t border-line-light py-3 text-maroon-800 hover:bg-surface-warm"
                      key={String(title)}
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-success-bg">
                        <HelpIcon size={16} />
                      </span>
                      <span className="flex flex-1 flex-col gap-1">
                        <strong className="text-[10px] text-ink">
                          {String(title)}
                        </strong>
                        <small className="text-[9px] leading-relaxed text-muted">
                          {String(text)}
                        </small>
                      </span>
                      <ArrowRight size={14} />
                    </Link>
                  );
                })}
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-surface-warm p-4 text-maroon-800">
                <ShieldCheck size={20} />
                <span className="flex flex-col gap-1">
                  <strong className="text-xs text-ink">
                    Your Privacy Matters
                  </strong>
                  <small className="text-[10px] text-muted">
                    Conversations with our support team are confidential.
                  </small>
                </span>
              </div>
            </aside>
          </div>
        </section>
        <section className="py-22.5">
          <div className="page-container page-container-inset">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-5">
              <div>
                <span className="text-[10px] font-bold tracking-[.15em] text-maroon-800">
                  OUR LOCATIONS
                </span>
                <h2 className="my-3 font-bondwell-serif text-3xl font-bold text-ink">
                  Visit ShahiGhotok.com Near You
                </h2>
                <p className="text-xs text-muted">
                  Meet our consultants and learn more about our matrimonial
                  services in person.
                </p>
              </div>
              <Link
                className={`${buttonStyles.base} ${buttonStyles.outlinePrimary}`}
                to="/contact-us"
              >
                All Office Locations <MapPin size={15} />
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {officeLocations.map((office, index) => (
                <article
                  className="relative rounded-xl border border-line bg-white p-5 shadow-sm"
                  key={office.title}
                >
                  <span className="absolute right-4 top-4 font-bondwell-serif text-xl text-line">
                    0{index + 1}
                  </span>
                  <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-success-bg text-success-text">
                    <MapPin size={20} />
                  </span>
                  <small className="text-[9px] font-bold tracking-widest text-maroon-800">
                    BANGLADESH
                  </small>
                  <h3 className="my-2 font-bondwell-serif text-lg text-ink">
                    {office.title}
                  </h3>
                  <p className="min-h-16 text-[10px] leading-relaxed text-muted">
                    {office.address}
                  </p>
                  <a
                    className="text-xs font-bold text-maroon-800"
                    href={`tel:${office.phone}`}
                  >
                    {office.phone}
                  </a>
                  <span className="mt-4 block border-t border-line-light pt-3 text-[9px] text-muted">
                    Open Now · Sat–Thu, 9:00AM–7:00PM
                  </span>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-linear-to-br from-maroon-950 to-maroon-800 py-16 text-center text-white">
          <div className="mx-auto w-[calc(100%-40px)] max-w-310">
            <span className="text-[10px] font-bold tracking-[.15em] text-gold-500">
              LOOKING FOR MORE PERSONAL GUIDANCE?
            </span>
            <h2 className="my-4 font-bondwell-serif text-3xl font-bold">
              Speak with a Matchmaking Consultant
            </h2>
            <p className="mb-7 text-xs text-white/80">
              Our dedicated team can help guide you through your journey.
            </p>
            <Link
              to="/packages"
              className={`${buttonStyles.base} ${buttonStyles.gold}`}
            >
              Explore Assisted Matrimony <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
