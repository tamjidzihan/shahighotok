import { useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  ClipboardCheck,
  Heart,
  HeartHandshake,
  LockKeyhole,
  Search,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumb } from "../components/layout/Breadcrumb";
import { Reveal } from "../components/ui/Reveal";
import { ButtonLink } from "../components/ui/Button";

function MockProfile() {
  return (
    <>
      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_14px_40px_rgba(64,0,12,.1)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-light pb-4 text-xs font-bold text-maroon-800">
          <span className="flex items-center gap-2">
            <UserRound size={17} /> Create Profile
          </span>
          <small className="font-normal text-muted">
            Matrimonial Registration
          </small>
          <span className="rounded-full bg-success-bg px-3 py-1 text-[9px]">
            Step 1 of 4
          </span>
        </div>
        <div className="my-5 flex items-center gap-3">
          <div className="grid h-11 w-11 place-items-center rounded-full bg-success-bg font-bold text-success-text">
            AR
          </div>
          <div className="flex flex-1 flex-col gap-1">
            <strong className="text-xs text-ink">Ayesha Rahman</strong>
            <span className="text-[10px] text-muted">28 years · Dhaka</span>
          </div>
          <BadgeCheck className="text-maroon-800" size={17} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          {[
            ["Full Name", "Ayesha Rahman"],
            ["Age", "28 years"],
            ["Religion", "Islam"],
            ["Education", "MBA"],
            ["Profession", "Software Engineer"],
            ["District", "Dhaka"],
          ].map(([key, value]) => (
            <div className="rounded-lg bg-surface-warm p-3" key={key}>
              <span className="block text-[9px] text-muted">{key}</span>
              <strong className="mt-1 block text-[10px] text-ink">
                {value}
              </strong>
            </div>
          ))}
        </div>
        <div className="mt-5 flex justify-between text-[10px] text-muted">
          <span>Profile Completion</span>
          <strong className="text-maroon-800">75%</strong>
        </div>
        <div className="mt-2 h-2 overflow-hidden rounded-full bg-success-bg">
          <span className="block h-full w-3/4 rounded-full bg-maroon-800" />
        </div>
        <div className="mt-5 flex items-center gap-2 rounded-lg bg-success-bg p-3 text-[10px] font-semibold text-maroon-800">
          <Check size={15} /> Profile Created Successfully
        </div>
      </div>
    </>
  );
}

function VerifyMock() {
  return (
    <>
      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_14px_40px_rgba(64,0,12,.1)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-light pb-4 text-xs font-bold text-maroon-800">
          <span className="flex items-center gap-2">
            <ShieldCheck size={17} /> Profile Verification
          </span>
          <small className="font-normal text-muted">
            Multi-layer trust system
          </small>
          <span className="rounded-full bg-success-bg px-3 py-1 text-[9px]">
            Step 2 of 4
          </span>
        </div>
        {[
          ["Candidate Verification", "Personal details confirmed"],
          ["Guardian Verification", "Family reference checked"],
          ["Identity Document", "NID / Passport validated"],
        ].map(([label, text], index) => (
          <div
            className="flex items-center gap-3 border-b border-line-light py-4"
            key={label}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-success-bg text-success-text">
              {index === 2 ? (
                <LockKeyhole size={17} />
              ) : (
                <ClipboardCheck size={17} />
              )}
            </span>
            <span className="flex flex-1 flex-col gap-1">
              <strong className="text-[10px] text-ink">{label}</strong>
              <small className="text-[9px] text-muted">{text}</small>
            </span>
            <i className="rounded-full bg-warning-bg px-2.5 py-1 text-[9px] not-italic text-warning-text">
              Pending
            </i>
          </div>
        ))}
        <div className="mt-4 flex items-center gap-3 rounded-lg bg-surface-warm p-3">
          <BadgeCheck className="text-maroon-800" size={24} />
          <span className="flex flex-1 flex-col gap-1">
            <strong className="text-[10px] text-ink">
              ShahiGhotok.com Verified
            </strong>
            <small className="text-[9px] text-muted">
              Awaiting verification...
            </small>
          </span>
          <span className="h-2 w-2 rounded-full bg-gold-500" />
        </div>
      </div>
    </>
  );
}

function SearchMock() {
  return (
    <>
      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_14px_40px_rgba(64,0,12,.1)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-light pb-4 text-xs font-bold text-maroon-800">
          <span className="flex items-center gap-2">
            <Search size={17} /> Find Your Match
          </span>
          <small className="font-normal text-muted">
            Smart matrimonial search
          </small>
          <span className="rounded-full bg-success-bg px-3 py-1 text-[9px]">
            Step 3 of 4
          </span>
        </div>
        <div className="my-4 flex items-center gap-2 rounded-lg border border-line-light bg-surface p-3 text-[10px] text-muted">
          <Search size={15} /> Search profiles...
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[
            ["Age", "25 - 32"],
            ["Religion", "Any"],
            ["Education", "Graduate+"],
            ["Profession", "Any"],
            ["Location", "Dhaka"],
          ].map(([label, value]) => (
            <div className="rounded-lg bg-surface-warm p-3" key={label}>
              <small className="block text-[9px] text-muted">{label}</small>
              <strong className="mt-1 block text-[10px] text-ink">
                {value}
              </strong>
            </div>
          ))}
        </div>
        <button className="my-4 flex w-full items-center justify-center gap-2 rounded-lg bg-maroon-800 py-3 text-[10px] font-bold text-white">
          <Search size={14} /> Search Profiles
        </button>
        <div className="flex items-center gap-3 border-t border-line-light py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-success-bg text-xs font-bold text-maroon-800">
            N
          </span>
          <span className="flex flex-1 flex-col gap-1">
            <strong className="text-[10px] text-ink">Nusrat Jahan</strong>
            <small className="text-[9px] text-muted">
              27 yrs · Teacher · Dhaka
            </small>
          </span>
          <b className="text-[9px] text-maroon-800">Good Match</b>
        </div>
        <div className="flex items-center gap-3 border-t border-line-light py-3">
          <span className="grid h-9 w-9 place-items-center rounded-full bg-warning-bg text-xs font-bold text-warning-text">
            M
          </span>
          <span className="flex flex-1 flex-col gap-1">
            <strong className="text-[10px] text-ink">
              Mim Akter <BadgeCheck className="inline" size={12} />
            </strong>
            <small className="text-[9px] text-muted">
              29 yrs · Doctor · Chattogram
            </small>
          </span>
          <b className="text-[9px] text-maroon-800">Verified</b>
        </div>
        <div className="border-t border-line-light pt-3 text-[9px] text-muted">
          Showing <strong>2</strong> of 2,847 matches{" "}
          <Link className="ml-2 font-bold text-maroon-800" to="/register">
            View all →
          </Link>
        </div>
      </div>
    </>
  );
}

function ConnectMock() {
  const [sent, setSent] = useState(false);
  return (
    <>
      <div className="rounded-2xl border border-line bg-white p-5 shadow-[0_14px_40px_rgba(64,0,12,.1)] sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line-light pb-4 text-xs font-bold text-maroon-800">
          <span className="flex items-center gap-2">
            <Heart size={17} /> Start Your Journey
          </span>
          <small className="font-normal text-muted">
            Connect & communicate
          </small>
          <span className="rounded-full bg-success-bg px-3 py-1 text-[9px]">
            Step 4 of 4
          </span>
        </div>
        <div className="my-6 flex items-center justify-center gap-4 text-center">
          <div className="flex flex-col items-center gap-2">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-success-bg font-bondwell-serif text-lg text-maroon-800">
              A
            </span>
            <strong className="text-[10px] text-ink">Ayesha Rahman</strong>
            <small className="text-[9px] text-muted">28 · Dhaka</small>
            <b className="text-[8px] tracking-widest text-maroon-800">BRIDE</b>
          </div>
          <Heart className="text-danger-text" fill="currentColor" size={19} />
          <div className="flex flex-col items-center gap-2">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-warning-bg font-bondwell-serif text-lg text-warning-text">
              T
            </span>
            <strong className="text-[10px] text-ink">Towhid Alam</strong>
            <small className="text-[9px] text-muted">32 · Dhaka</small>
            <b className="text-[8px] tracking-widest text-warning-text">
              GROOM
            </b>
          </div>
        </div>
        <button
          className={`flex w-full items-center justify-center gap-2 rounded-lg py-3 text-xs font-bold text-white ${sent ? "bg-maroon-800" : "bg-danger-text hover:bg-danger-text"}`}
          onClick={() => setSent(true)}
        >
          {sent ? <Check size={15} /> : <Heart size={15} />}{" "}
          {sent ? "Proposal Sent" : "Send Proposal"}
        </button>
        <div className="my-5 grid grid-cols-4 gap-2">
          {[
            "Profile Viewed",
            "Proposal Sent",
            "Message Started",
            "Connection Established",
          ].map((item, index) => (
            <div
              className="flex flex-col items-center gap-2 text-center"
              key={item}
            >
              <span
                className={`grid h-7 w-7 place-items-center rounded-full text-[10px] ${index === 0 || (sent && index === 1) ? "bg-maroon-800 text-white" : "bg-line-light text-muted"}`}
              >
                {index < 1 || (sent && index === 1) ? (
                  <Check size={12} />
                ) : (
                  index + 1
                )}
              </span>
              <small className="text-[8px] leading-tight text-muted">
                {item}
              </small>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-center gap-2 rounded-lg bg-surface-warm p-3 text-[10px] font-semibold text-maroon-800">
          <Sparkles size={17} /> Your Journey Has Begun <Heart size={15} />
        </div>
      </div>
    </>
  );
}

const tourSteps = [
  {
    number: "01",
    title: "Create Your Profile",
    description:
      "Start your journey by creating your matrimonial profile. Add your personal information, education, profession, preferences and a recent photograph.",
    note: "Start with a complete and trusted profile.",
    Mock: MockProfile,
    icon: UserRound,
  },
  {
    number: "02",
    title: "Verify Your Profile",
    description:
      "Your profile goes through ShahiGhotok.com's verification process before becoming fully active. ShahiGhotok.com uses a multi-layer verification approach to build trust between families.",
    note: "Verified profiles build family trust.",
    Mock: VerifyMock,
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Search & Find Your Match",
    description:
      "Search thousands of matrimonial profiles using your preferred criteria such as age, religion, education, profession, location and more.",
    note: "Find the right match with smart filters.",
    Mock: SearchMock,
    icon: Search,
  },
  {
    number: "04",
    title: "Connect & Start Your Journey",
    description:
      "Choose the right membership package to connect with your preferred Bride or Groom, send proposals, communicate securely and move forward toward a meaningful relationship.",
    note: "Begin a meaningful connection, securely.",
    Mock: ConnectMock,
    icon: HeartHandshake,
  },
];

export function QuickTourPage() {
  return (
    <>
      <main className="subpage quick-tour-page">
        <Breadcrumb title="Quick Tour" />
        <section className="tour-intro-section bg-white py-20">
          <div className="mx-auto w-[calc(100%-70px)] max-w-310">
            <Reveal className="section-title-center">
              <span className="section-kicker">HOW BIBAHABD WORKS</span>
              <h2>Your Journey to Finding the Right Life Partner</h2>
              <p>
                From creating your profile to connecting with the right family,
                ShahiGhotok.com makes your matchmaking journey simple, secure
                and guided.
              </p>
            </Reveal>
            <div className="space-y-12">
              {tourSteps.map(({ Mock, icon: Icon, ...step }, index) => (
                <Reveal
                  className="grid items-center gap-8 md:grid-cols-2"
                  delay={index * 80}
                  key={step.number}
                >
                  <div>
                    <span className="inline-flex items-center gap-2 text-[10px] font-bold tracking-widest text-maroon-800">
                      <Icon size={16} /> STEP {step.number}
                    </span>
                    <h3 className="my-3 font-bondwell-serif text-2xl font-bold text-ink">
                      {step.title}
                    </h3>
                    <p className="text-xs leading-7 text-muted">
                      {step.description}
                    </p>
                    <div className="mt-5 flex items-center gap-2 rounded-lg bg-surface-warm p-3 text-[10px] font-semibold text-maroon-800">
                      <Check size={15} /> {step.note}
                    </div>
                  </div>
                  <Mock />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-linear-to-br from-maroon-950 to-maroon-800 py-16 text-center text-white">
          <div className="mx-auto w-[calc(100%-40px)] max-w-310">
            <span className="text-[10px] font-bold tracking-[.15em] text-gold-500">
              START TODAY
            </span>
            <h2 className="my-4 font-bondwell-serif text-3xl font-bold md:text-4xl">
              Your Journey to Forever Starts Here
            </h2>
            <p className="mx-auto mb-7 max-w-2xl text-sm text-white/80">
              Create your profile and take the first step toward finding your
              perfect life partner.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <ButtonLink to="/register" variant="gold">
                Create Profile <ArrowRight size={15} />
              </ButtonLink>
              <ButtonLink to="/#search" variant="outlineLight">
                Explore Profiles
              </ButtonLink>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
