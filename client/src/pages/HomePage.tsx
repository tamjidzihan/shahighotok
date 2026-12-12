import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Heart,
  LockKeyhole,
  MessageCircle,
  Search,
  ShieldCheck,
  UserRound,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  ButtonLink,
  buttonClasses as buttonStyles,
} from "../components/ui/Button";
import { Reveal } from "../components/ui/Reveal";
import { packages, serviceImage } from "../data/packages";

function SearchPanel() {
  const [message, setMessage] = useState("");
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setMessage(
      "Create a profile to view verified matches that fit your preferences.",
    );
  };
  return (
    <>
      <div className="soulmate-card w-full rounded-[23px] bg-white/97 px-8 py-7.75 text-ink shadow-[0_15px_48px_rgba(0,0,0,.24)]">
        <h2 className="m-0 font-bondwell-serif text-xl font-bold text-maroon-800">
          Search Your Soulmate
        </h2>
        <div className="search-separator my-5.5 mb-6 h-px bg-line" />
        <form className="flex flex-col gap-4.25" onSubmit={submit}>
          <label className="flex flex-col gap-2 text-[10px] font-bold tracking-[.055em] text-muted">
            I AM LOOKING FOR
            <select
              className="h-11.5 w-full rounded-lg border border-line-light bg-surface px-3 text-[13px] font-normal text-ink outline-none focus:border-maroon-800 focus:ring-2 focus:ring-maroon-800/15"
              defaultValue="Bride"
            >
              <option>Bride</option>
              <option>Groom</option>
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-2 text-[10px] font-bold tracking-[.055em] text-muted">
              AGE FROM
              <select
                className="h-11.5 w-full rounded-lg border border-line-light bg-surface px-3 text-[13px] font-normal text-ink outline-none focus:border-maroon-800"
                defaultValue="20"
              >
                {Array.from({ length: 41 }, (_, i) => (
                  <option key={i}>{18 + i}</option>
                ))}
              </select>
            </label>
            <label className="flex flex-col gap-2 text-[10px] font-bold tracking-[.055em] text-muted">
              AGE TO
              <select
                className="h-11.5 w-full rounded-lg border border-line-light bg-surface px-3 text-[13px] font-normal text-ink outline-none focus:border-maroon-800"
                defaultValue="35"
              >
                {Array.from({ length: 41 }, (_, i) => (
                  <option key={i}>{20 + i}</option>
                ))}
              </select>
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-2 text-[10px] font-bold tracking-[.055em] text-muted">
              RELIGION
              <select
                className="h-11.5 w-full rounded-lg border border-line-light bg-surface px-3 text-[13px] font-normal text-ink outline-none focus:border-maroon-800"
                defaultValue="Muslim"
              >
                <option>Muslim</option>
                <option>Hindu</option>
                <option>Christian</option>
                <option>Buddhist</option>
                <option>Other</option>
              </select>
            </label>
            <label className="flex flex-col gap-2 text-[10px] font-bold tracking-[.055em] text-muted">
              RESIDING IN
              <select
                className="h-11.5 w-full rounded-lg border border-line-light bg-surface px-3 text-[13px] font-normal text-ink outline-none focus:border-maroon-800"
                defaultValue="Bangladesh"
              >
                <option>Bangladesh</option>
                <option>United Kingdom</option>
                <option>United States</option>
                <option>Canada</option>
                <option>Australia</option>
                <option>United Arab Emirates</option>
              </select>
            </label>
          </div>
          <button
            className="mt-0.5 flex min-h-12.75 w-full items-center justify-center gap-2.5 rounded-[10px] bg-maroon-800 text-sm font-bold text-white shadow-[0_8px_16px_rgba(64,0,12,.22)] transition hover:-translate-y-0.5 hover:bg-maroon-900"
            type="submit"
          >
            <Search size={18} /> Find My Match
          </button>
          {message && (
            <p
              className="m-0 text-[10px] leading-relaxed text-muted"
              role="status"
            >
              {message}{" "}
              <Link
                className="font-bold text-maroon-800 underline"
                to="/register"
              >
                Register now
              </Link>
            </p>
          )}
        </form>
      </div>
    </>
  );
}

const introFeatures = [
  {
    icon: ShieldCheck,
    title: "3-Layer Verification",
    text: "Every profile verified through phone, NID & manual review",
  },
  {
    icon: LockKeyhole,
    title: "100% Privacy Protected",
    text: "Your data stays private until you choose to connect",
  },
  {
    icon: Heart,
    title: "Human Matchmaking",
    text: "Expert consultants personally assist your journey",
  },
  {
    icon: BadgeCheck,
    title: "Verified Profiles",
    text: "Genuine profiles with authentic information and photos",
  },
  {
    icon: UsersRound,
    title: "Trusted Worldwide",
    text: "Members from 150+ countries trust ShahiGhotok.com",
  },
  {
    icon: MessageCircle,
    title: "Secure Communication",
    text: "Encrypted messaging with full privacy controls",
  },
];

export function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const heroBackdropRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const backdrop = heroBackdropRef.current;
    if (!hero || !backdrop || !("IntersectionObserver" in window)) return;

    let isIntersecting = false;
    const updatePlayback = () => {
      backdrop.classList.toggle(
        "home-hero-backdrop-active",
        isIntersecting && document.visibilityState === "visible",
      );
    };
    const observer = new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      updatePlayback();
    });

    observer.observe(hero);
    document.addEventListener("visibilitychange", updatePlayback);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updatePlayback);
    };
  }, []);

  return (
    <>
      <main>
        <section
          ref={heroRef}
          className="home-hero relative flex min-h-screen items-center overflow-hidden bg-maroon-950 text-white"
        >
          <div
            ref={heroBackdropRef}
            className="home-hero-backdrop absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage:
                "linear-gradient(110deg,rgba(0,0,0,.78),rgba(0,0,0,.54) 45%,rgba(0,0,0,.66)),url('/images/hero-couple.jpg')",
              backgroundPosition: "center 42%",
            }}
          />
          <div className="home-hero-layout relative z-1 mx-auto grid w-[calc(100%-70px)] max-w-310 items-center gap-12 py-28 lg:grid-cols-[1.12fr_.82fr]">
            <div className="home-hero-copy max-w-162.5">
              <span className="inline-flex min-h-8.5 items-center gap-2 rounded-full border border-gold-500/55 bg-maroon-950/30 px-4 text-[10px] font-bold tracking-wide text-gold-500">
                <span className="home-hero-badge-dot h-1.5 w-1.5 rounded-full bg-gold-500" />{" "}
                CELEBRATING 20+ YEARS OF EXCELLENCE
              </span>
              <h1 className="mt-6 mb-5 font-bondwell-serif text-[clamp(50px,6.1vw,78px)] font-semibold leading-[.99] tracking-[-.045em]">
                Find Your Perfect
                <br />
                <em className="font-thin italic text-gold-300">Life Partner</em>
              </h1>
              <p className="max-w-142.5 text-[15px] leading-[1.8] text-white/90">
                Join millions who found love through Bangladesh's most trusted,
                verified, and secure matrimonial platform.
              </p>
              <div className="mt-9 flex items-center gap-5 [&_div]:flex [&_div]:flex-col [&_div]:gap-1 [&_strong]:font-bondwell-serif [&_strong]:text-2xl [&_strong]:text-gold-500 [&_span]:text-[10px] [&_span]:font-semibold [&_span]:text-white/75 [&_i]:h-9.5 [&_i]:w-px [&_i]:bg-white/40">
                <div>
                  <strong>500K+</strong>
                  <span>MEMBERS</span>
                </div>
                <i />
                <div>
                  <strong>5K+</strong>
                  <span>MARRIAGES</span>
                </div>
                <i />
                <div>
                  <strong>150+</strong>
                  <span>COUNTRIES</span>
                </div>
              </div>
              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/register"
                  className={`${buttonStyles.base} ${buttonStyles.gold}`}
                >
                  Create Profile
                </Link>
                <a
                  href="#featured-profiles"
                  className={`${buttonStyles.base} ${buttonStyles.outlineLight}`}
                >
                  Browse Profiles
                </a>
              </div>
            </div>
            <div className="home-hero-search w-full" id="search">
              <SearchPanel />
            </div>
          </div>
          <a
            href="#explore"
            className="absolute bottom-6 left-1/2 z-2 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-semibold tracking-[.12em] text-white/75"
          >
            <span className="home-scroll-indicator relative h-10 w-5.5 rounded-[14px] border border-white/60 before:absolute before:left-2.25 before:top-1.75 before:h-1.75 before:w-0.5 before:rounded-full before:bg-white" />
            <span>SCROLL TO EXPLORE</span>
          </a>
        </section>

        <section
          id="explore"
          className="feature-ribbon bg-surface-warm py-8 shadow-[0_7px_25px_rgba(64,0,12,.07)]"
        >
          <div className="feature-ribbon-grid mx-auto grid w-[calc(100%-70px)] max-w-310 gap-6 md:grid-cols-3">
            {introFeatures.map(({ icon: Icon, title, text }, index) => (
              <Reveal
                className="flex items-center gap-3"
                delay={index * 70}
                key={title}
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-success-bg text-success-text">
                  <Icon size={20} />
                </span>
                <span>
                  <strong className="mb-1 block text-xs text-ink">
                    {title}
                  </strong>
                  <small className="block text-[9px] leading-relaxed text-muted">
                    {text}
                  </small>
                </span>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="home-about section-pad py-22.5">
          <div className="about-grid mx-auto grid w-[calc(100%-70px)] max-w-310 items-center gap-16 md:grid-cols-2">
            <Reveal className="relative min-h-110">
              <img
                className="h-110 w-[88%] rounded-tr-[80px] rounded-bl-lg rounded-tl-lg object-cover shadow-xl"
                src="https://bibahabd.com/assets/frontend-photos/bibahabd-why-us.webp"
                alt="A newly married couple celebrating together"
              />
              <span className="absolute bottom-8 right-0 flex h-34.25 w-34.25 flex-col items-center justify-center rounded-full border-[7px] border-white bg-maroon-800 text-center text-white shadow-xl">
                <strong className="font-bondwell-serif text-[34px] leading-none">
                  20+
                </strong>
                <small className="mt-1.5 text-[10px] leading-tight">
                  Years of
                  <br />
                  Excellence
                </small>
              </span>
            </Reveal>
            <Reveal className="" delay={100}>
              <span className="text-[10px] font-bold tracking-[.15em] text-maroon-800">
                WHY CHOOSE US
              </span>
              <h2 className="my-3 font-bondwell-serif text-[clamp(31px,3.8vw,45px)] font-bold leading-tight text-ink">
                Bangladesh's <em className="text-maroon-800">Most Trusted</em>
                <br />
                Matrimonial Platform
              </h2>
              <p className="text-xs leading-[1.9] text-muted">
                Since 2007, ShahiGhotok.com has been the bridge between hearts —
                connecting Bangladeshi families with love, trust, and respect.
                Our platform combines the warmth of traditional matchmaking with
                modern technology.
              </p>
              <div className="my-6 grid gap-4">
                {[
                  [
                    "AI-Powered Compatibility",
                    "Smart algorithm matches based on values, lifestyle & preferences",
                  ],
                  [
                    "Dedicated Relationship Managers",
                    "Personal guidance from experienced matchmaking consultants",
                  ],
                  [
                    "Family-Focused Platform",
                    "Designed for families to participate in the search together",
                  ],
                  [
                    "5,000+ Success Stories",
                    "Thousands of happy couples found love through ShahiGhotok.com",
                  ],
                ].map(([title, text]) => (
                  <div className="flex items-start gap-3" key={title}>
                    <Check
                      className="mt-0.5 shrink-0 text-maroon-800"
                      size={17}
                    />
                    <span>
                      <strong className="mb-1 block text-[11px] text-ink">
                        {title}
                      </strong>
                      <small className="block text-[9px] leading-relaxed text-muted">
                        {text}
                      </small>
                    </span>
                  </div>
                ))}
              </div>
              <ButtonLink variant="primary" to="/register">
                Start Your Journey <ArrowRight size={16} />
              </ButtonLink>
            </Reveal>
          </div>
        </section>

        <section
          id="featured-profiles"
          className="featured-section section-pad bg-surface-warm py-22.5"
        >
          <div className="mx-auto w-[calc(100%-70px)] max-w-310">
            <Reveal className="section-title-center">
              <span className="section-kicker">FEATURED PROFILES</span>
              <h2>
                Meet Today's <em>Featured</em> Members
              </h2>
              <p>
                Verified, genuine profiles from Bangladeshi professionals
                worldwide
              </p>
            </Reveal>
            <div className="profile-grid grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  id: "B402092",
                  age: "23 years",
                  city: "Khulna",
                  job: "Fashion Designer",
                  photo:
                    "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=700&q=85",
                },
                {
                  id: "B401653",
                  age: "28 years",
                  city: "Barguna",
                  job: "Customer Support Professional",
                  photo:
                    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=700&q=85",
                },
                {
                  id: "B401298",
                  age: "29 years",
                  city: "Chittagong",
                  job: "Doctor",
                  photo:
                    "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=700&q=85",
                },
                {
                  id: "B401078",
                  age: "27 years",
                  city: "Bogra",
                  job: "Student",
                  photo:
                    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=700&q=85",
                },
              ].map((profile, index) => (
                <Reveal
                  className="overflow-hidden rounded-xl border border-line bg-white shadow-sm transition hover:-translate-y-1.5 hover:shadow-lg"
                  delay={index * 75}
                  key={profile.id}
                >
                  <div className="relative h-55 overflow-hidden bg-surface-gold">
                    <img
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                      src={profile.photo}
                      alt="Member portrait"
                    />
                    <span className="absolute left-2.5 top-3 flex items-center gap-1 rounded-full bg-white px-2 py-1.5 text-[9px] font-bold text-maroon-800">
                      <BadgeCheck size={13} /> Verified
                    </span>
                    <button
                      className="absolute right-2.5 top-2.5 grid h-8 w-8 place-items-center rounded-full bg-white text-maroon-800 hover:text-danger-text"
                      aria-label="Save profile"
                    >
                      <Heart size={17} />
                    </button>
                  </div>
                  <div className="flex flex-col gap-2 p-4">
                    <span className="text-[10px] font-bold text-maroon-800">
                      {profile.id}
                    </span>
                    <strong className="text-[11px] text-ink">
                      {profile.age} · {profile.city}
                    </strong>
                    <span className="text-[10px] text-muted">
                      {profile.job}
                    </span>
                    <Link
                      className="mt-1 flex items-center gap-1 text-[10px] font-bold text-maroon-800"
                      to="/register"
                    >
                      View Profile <ArrowRight size={13} />
                    </Link>
                  </div>
                </Reveal>
              ))}
            </div>
            <div className="mt-9 flex justify-center">
              <Link
                className={`${buttonStyles.base} ${buttonStyles.outlinePrimary}`}
                to="/register"
              >
                View All Profiles <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <section
          id="success-stories"
          className="success-section overflow-hidden py-20 text-white bg-maroon-950"
        >
          <div className="success-grid mx-auto grid w-[calc(100%-70px)] max-w-310 items-center gap-16 md:grid-cols-[.9fr_1.1fr]">
            <Reveal className="success-copy">
              <span className="text-[10px] font-bold tracking-[.15em] text-gold-500">
                REAL PEOPLE. REAL STORIES.
              </span>
              <h2 className="my-3 font-bondwell-serif text-[clamp(32px,4vw,47px)] font-bold text-white">
                Some beginnings become{" "}
                <em className="text-gold-500">forever.</em>
              </h2>
              <p className="max-w-112.5 text-xs leading-[1.9] text-white/80">
                Every successful match is a reminder that the right connection
                can change everything. These are a few of the many families who
                began their journey with us.
              </p>
              <div className="my-6 flex flex-col gap-0.5">
                <strong className="font-bondwell-serif text-[29px] text-gold-500">
                  5K+
                </strong>
                <span className="text-[10px] text-white/75">
                  Happy Marriages
                </span>
              </div>
              <Link
                className={`${buttonStyles.base} ${buttonStyles.gold}`}
                to="/quick-tour"
              >
                Read Their Stories <ArrowRight size={15} />
              </Link>
            </Reveal>
            <Reveal className="relative min-h-91.25" delay={120}>
              <img
                className="h-91.25 w-full rounded-xl border-[7px] border-white/15 object-cover"
                src="https://bibahabd.com/assets/frontend-photos/blog/hero-wedding-new.webp"
                alt="A couple celebrating their wedding"
              />
              <div className="absolute -bottom-6 right-0 w-[min(370px,85%)] rounded-xl bg-white p-5 text-ink shadow-xl">
                <span className="tracking-[3px] text-gold-500">★★★★★</span>
                <p className="my-2 font-bondwell-serif text-sm italic leading-relaxed text-muted">
                  “A trusted platform made our family's search feel easier and
                  more hopeful.”
                </p>
                <strong className="text-[9px] text-maroon-800">
                  A ShahiGhotok.com success story
                </strong>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="home-journey section-pad bg-white py-22.5">
          <div className="mx-auto w-[calc(100%-70px)] max-w-310">
            <Reveal className="section-title-center">
              <span className="section-kicker">YOUR JOURNEY</span>
              <h2>
                A trusted path to <em>together.</em>
              </h2>
              <p>Thoughtful support at every step of your search.</p>
            </Reveal>
            <div className="journey-cards grid gap-4.5 sm:grid-cols-2 lg:grid-cols-4">
              {[
                [
                  "01",
                  "Create Your Profile",
                  "Share your story and what you're looking for.",
                  UserRound,
                ],
                [
                  "02",
                  "Verify & Build Trust",
                  "Our team carefully reviews member profiles.",
                  ShieldCheck,
                ],
                [
                  "03",
                  "Find Your Match",
                  "Discover profiles that fit your preferences.",
                  Search,
                ],
                [
                  "04",
                  "Connect & Begin",
                  "Start a conversation and take the next step.",
                  Heart,
                ],
              ].map(([number, title, text, Icon], index) => {
                const JourneyIcon = Icon as typeof UserRound;
                return (
                  <Reveal
                    className="relative min-h-51.25 rounded-lg border border-line bg-white p-6 transition hover:-translate-y-1 hover:shadow-lg"
                    delay={index * 80}
                    key={String(number)}
                  >
                    <span className="absolute right-4 top-4 font-bondwell-serif text-xl text-line">
                      {String(number)}
                    </span>
                    <span className="mb-5 grid h-11.5 w-11.5 place-items-center rounded-full bg-success-bg text-success-text">
                      <JourneyIcon size={23} />
                    </span>
                    <h3 className="mb-2 font-bondwell-serif text-[17px] text-ink">
                      {String(title)}
                    </h3>
                    <p className="m-0 text-[10px] leading-relaxed text-muted">
                      {String(text)}
                    </p>
                  </Reveal>
                );
              })}
            </div>
            <div className="mt-9 flex justify-center">
              <Link
                className={`${buttonStyles.base} ${buttonStyles.outlinePrimary}`}
                to="/quick-tour"
              >
                Explore the Quick Tour <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>

        <section className="home-packages section-pad bg-surface-warm py-22.5">
          <div className="mx-auto w-[calc(100%-70px)] max-w-310">
            <Reveal className="section-title-center">
              <span className="section-kicker">MEMBERSHIP PLANS</span>
              <h2>
                Find the right <em>package</em> for you
              </h2>
              <p>Choose the support that feels right for your journey.</p>
            </Reveal>
            <div className="home-plan-grid grid gap-5 md:grid-cols-3">
              {packages.slice(2, 5).map((plan, index) => (
                <Reveal
                  className="overflow-hidden rounded-xl border border-line bg-white pb-6 shadow-sm"
                  delay={index * 70}
                  key={plan.name}
                >
                  <img
                    className="h-42.5 w-full object-cover"
                    src={serviceImage(plan.image)}
                    alt=""
                  />
                  <span className="mx-5 mt-4 inline-block text-[9px] font-bold uppercase tracking-widest text-maroon-800">
                    {plan.category}
                  </span>
                  <h3 className="mx-5 mt-1 font-bondwell-serif text-2xl text-ink">
                    {plan.name}
                  </h3>
                  <p className="mx-5 text-[10px] text-muted">{plan.tagline}</p>
                  <strong className="mx-5 my-4 block font-bondwell-serif text-[22px] text-maroon-800">
                    {plan.price}
                    <small className="font-bondwell-sans text-[9px] font-normal text-muted">
                      {" "}
                      / {plan.duration}
                    </small>
                  </strong>
                  <Link
                    to="/packages"
                    className={`${buttonStyles.base} ${buttonStyles.outlinePrimary} mx-5 min-h-10 w-[calc(100%-40px)]`}
                  >
                    Explore Package <ArrowRight size={14} />
                  </Link>
                </Reveal>
              ))}
            </div>
            <div className="mt-9 flex justify-center">
              <Link
                className={`${buttonStyles.base} ${buttonStyles.primary}`}
                to="/packages"
              >
                View All Packages <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
