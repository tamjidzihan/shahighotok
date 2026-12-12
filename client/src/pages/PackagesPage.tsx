import { useQuery } from "@tanstack/react-query";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Eye,
  HeartHandshake,
  LockKeyhole,
  MapPin,
  Phone,
  Sparkles,
  UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import { Breadcrumb } from "../components/layout/Breadcrumb";
import { buttonClasses as buttonStyles } from "../components/ui/Button";
import { Reveal } from "../components/ui/Reveal";
import {
  packages,
  packageTable,
  serviceImage,
  type PackagePlan,
} from "../data/packages";

function PackageCard({ plan }: { plan: PackagePlan }) {
  return (
    <>
      <article
        className={`overflow-hidden rounded-xl border ${plan.popular ? "border-maroon-800 shadow-lg" : "border-line shadow-sm"} bg-white`}
      >
        <div
          className="relative flex h-40 items-end justify-between bg-cover bg-center p-4"
          style={{
            backgroundImage: `linear-gradient(180deg,rgba(64,0,12,.02),rgba(64,0,12,.68)),url("${serviceImage(plan.image)}")`,
          }}
        >
          <span className="text-[9px] font-bold uppercase tracking-widest text-white">
            {plan.category}
          </span>
          {plan.popular && (
            <span className="rounded-full bg-gold-500 px-3 py-1 text-[9px] font-bold text-ink">
              BEST VALUE
            </span>
          )}
        </div>
        <div className="p-5">
          <p className="mb-1 text-[10px] text-muted">{plan.tagline}</p>
          <h3 className="m-0 font-bondwell-serif text-2xl text-ink">
            {plan.name}
          </h3>
          <div className="my-4 font-bondwell-serif text-xl font-bold text-maroon-800">
            {plan.price}
            <span className="font-bondwell-sans text-[9px] font-normal text-muted">
              {" "}
              / {plan.duration}
            </span>
          </div>
          <div className="mb-5 grid grid-cols-3 gap-2 rounded-lg bg-surface-warm p-3 text-center">
            {[
              ["Proposals", plan.proposals],
              ["Contacts", plan.contacts],
              ["Support", plan.support],
            ].map(([label, value]) => (
              <span className="flex min-w-0 flex-col gap-1" key={label}>
                <small className="text-[9px] text-muted">{label}</small>
                <strong className="truncate text-[10px] text-ink">
                  {value}
                </strong>
              </span>
            ))}
          </div>
          <span className="text-[9px] font-bold tracking-widest text-maroon-800">
            KEY MEMBERSHIP BENEFITS
          </span>
          <ul className="mt-3 space-y-2 p-0 text-[10px] leading-relaxed text-muted">
            {plan.features.map((feature) => (
              <li className="flex items-start gap-2" key={feature}>
                <Check className="mt-0.5 shrink-0 text-maroon-800" size={14} />{" "}
                {feature}
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to={`/register?package=${encodeURIComponent(plan.name)}`}
              className={`${buttonStyles.base} ${plan.popular ? buttonStyles.primary : buttonStyles.outlinePrimary}`}
            >
              Choose {plan.name} <ArrowRight size={14} />
            </Link>
            <Link
              className="text-xs font-semibold text-maroon-800 hover:underline"
              to={`/register?package=${encodeURIComponent(plan.name)}`}
            >
              + More benefits
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}

export function PackagesPage() {
  const {
    data: planList = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["bibahabd-packages"],
    queryFn: async () => packages,
  });
  return (
    <>
      <main className="subpage packages-page">
        <Breadcrumb title="Matrimony Service Packages" />
        <section className="packages-hero relative overflow-hidden bg-maroon-950 text-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(212,160,52,.18),transparent_35%)]" />
          <div className="page-container page-container-inset relative py-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-gold-500/55 bg-white/5 px-4 py-2 text-[10px] font-bold tracking-wide text-gold-500">
              <Sparkles size={14} /> BANGLADESH'S PREMIUM MATRIMONIAL PLATFORM
            </span>
            <h2 className="my-6 font-bondwell-serif text-[clamp(38px,5vw,64px)] font-bold leading-tight">
              Choose Your Perfect
              <br />
              <em className="text-gold-300">Matchmaking Package</em>
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-white/85">
              Trusted by 5,000+ happy couples since 2007. Our premium packages
              connect you with verified families through expert human
              consultants — because your soulmate deserves more than an
              algorithm.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#packages-list"
                className={`${buttonStyles.base} ${buttonStyles.gold}`}
              >
                <Sparkles size={15} /> Get Started Now
              </a>
              <a
                href="#compare"
                className={`${buttonStyles.base} ${buttonStyles.outlineLight}`}
              >
                <Eye size={16} /> Compare Packages
              </a>
            </div>
            <div className="mt-10 grid max-w-3xl grid-cols-2 gap-6 sm:grid-cols-4">
              {[
                ["5K+", "Success Stories"],
                ["2007", "Trusted Since"],
                ["150+", "Countries"],
                ["500K+", "Verified Profiles"],
              ].map(([value, label]) => (
                <span className="flex flex-col gap-1" key={label}>
                  <strong className="font-bondwell-serif text-2xl text-gold-500">
                    {value}
                  </strong>
                  <small className="text-[10px] text-white/75">{label}</small>
                </span>
              ))}
            </div>
          </div>
          <a
            className="absolute bottom-6 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-[9px] font-semibold tracking-[.12em] text-white/75"
            href="#packages-list"
          >
            <span className="h-10 w-5.5 rounded-[14px] border border-white/60" />
            <span>SCROLL</span>
          </a>
        </section>
        <section
          id="packages-list"
          className="packages-section section-pad py-22.5"
        >
          <div className="mx-auto w-[calc(100%-70px)] max-w-310">
            <Reveal className="section-title-center">
              <span className="section-kicker">MEMBERSHIP PLANS</span>
              <h2>Premium Packages For Every Journey</h2>
              <p>
                From elegant beginnings to royal matchmaking, choose the perfect
                plan that aligns with your life partner search.
              </p>
            </Reveal>
            {isLoading && (
              <div className="packages-loading">
                Loading membership options…
              </div>
            )}
            {isError && (
              <div className="packages-error">
                Unable to load packages. Please refresh to try again.
              </div>
            )}
            <div className="package-grid grid gap-6 md:grid-cols-3">
              {planList.map((plan, index) => (
                <Reveal key={plan.name} delay={index * 45}>
                  <PackageCard plan={plan} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
        <section className="difference-section section-pad py-22.5">
          <div className="mx-auto w-[calc(100%-70px)] max-w-310">
            <Reveal className="section-title-center">
              <span className="section-kicker">OUR DIFFERENCE</span>
              <h2>Why Families Trust ShahiGhotok.com</h2>
            </Reveal>
            <div className="difference-grid grid gap-4 md:grid-cols-3">
              {[
                [
                  HeartHandshake,
                  "Human Matchmaking",
                  "Real consultants personally handpick matches for you — no bots, no algorithms.",
                ],
                [
                  BadgeCheck,
                  "Verified Families",
                  "Every profile is manually reviewed and verified for authenticity and trust.",
                ],
                [
                  LockKeyhole,
                  "Privacy Protected",
                  "Your information is secured. Share contact details only when you choose.",
                ],
                [
                  UsersRound,
                  "Personalized Matching",
                  "We consider your values, preferences, and family background in every match.",
                ],
                [
                  MapPin,
                  "Overseas Matchmaking",
                  "Connect with Bangladeshi families across 40+ countries worldwide.",
                ],
                [
                  Phone,
                  "Dedicated Consultants",
                  "Premium members get a personal consultant dedicated to their journey.",
                ],
              ].map(([Icon, title, description], index) => {
                const FeatureIcon = Icon as typeof HeartHandshake;
                return (
                  <Reveal
                    className="rounded-xl border border-line bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                    key={String(title)}
                    delay={index * 50}
                  >
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-success-bg text-success-text">
                      <FeatureIcon size={23} />
                    </span>
                    <h3 className="mt-4 text-sm font-bold text-ink">
                      {String(title)}
                    </h3>
                    <p className="text-[10px] leading-relaxed text-muted">
                      {String(description)}
                    </p>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
        <section id="compare" className="py-22.5">
          <div className="mx-auto w-[calc(100%-40px)] max-w-310 md:w-[calc(100%-70px)]">
            <Reveal className="section-title-center">
              <span className="text-[10px] font-bold tracking-[.15em] text-maroon-800">
                PLAN COMPARISON
              </span>
              <h2>Compare All Plans</h2>
              <p>Find the membership that fits your journey.</p>
            </Reveal>
            <div className="overflow-x-auto rounded-xl border border-line shadow-sm">
              <table className="w-full min-w-212.5 border-collapse text-center text-[9px] [&_td]:border-b [&_td]:border-line-light [&_td]:px-3 [&_td]:py-3.5 [&_td]:text-muted [&_th]:px-3 [&_th]:py-3.5 [&_thead]:bg-maroon-800 [&_thead_th]:text-[10px] [&_thead_th]:text-white [&_tbody_th]:bg-surface-warm [&_tbody_th]:text-left [&_tbody_th]:text-ink [&_tbody_tr:last-child_td]:border-b-0">
                <thead>
                  <tr>
                    <th>Feature</th>
                    {[
                      "Coral",
                      "Onyx",
                      "Ruby",
                      "Pearl",
                      "Diamond",
                      "Match Making",
                      "Royal Match",
                    ].map((name) => (
                      <th key={name}>{name}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {packageTable.map((row) => (
                    <tr key={row[0]}>
                      {row.map((cell, index) =>
                        index === 0 ? (
                          <th
                            className="border-b border-line-light px-3 py-3.5"
                            key={cell}
                          >
                            {cell}
                          </th>
                        ) : (
                          <td key={`${row[0]}-${index}`}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section className="bg-linear-to-br from-maroon-950 to-maroon-800 px-5 py-15 text-center text-white">
          <div className="mx-auto w-full max-w-310">
            <h2 className="m-0 font-bondwell-serif text-3xl">
              Not sure which package is right for you?
            </h2>
            <p className="mb-5 text-xs text-white/80">
              Our matchmaking team will be happy to help you choose.
            </p>
            <Link
              className={`${buttonStyles.base} ${buttonStyles.gold}`}
              to="/contact-us"
            >
              Talk to a Consultant <ArrowRight size={15} />
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
