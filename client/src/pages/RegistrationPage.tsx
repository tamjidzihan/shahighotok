import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowRight,
  BadgeCheck,
  Check,
  Heart,
  LockKeyhole,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { Button, buttonClasses as buttonStyles } from "../components/ui/Button";
import { FormField, formControlClasses } from "../components/ui/FormField";
import {
  getChoiceCategoryOptions,
  getDependentChoiceOptions,
  type ChoiceOption,
} from "../lib/api";

export function RegistrationPage() {
  const location = useLocation();
  const loginMode =
    new URLSearchParams(location.search).get("mode") === "login";
  const [step, setStep] = useState(1);
  const [complete, setComplete] = useState(false);
  const [formError, setFormError] = useState("");
  const [loginError, setLoginError] = useState("");
  const [religions, setReligions] = useState<ChoiceOption[]>([]);
  const [religionsLoading, setReligionsLoading] = useState(true);
  const [religionLoadError, setReligionLoadError] = useState("");
  const [selectedReligionId, setSelectedReligionId] = useState("");
  const [communities, setCommunities] = useState<ChoiceOption[]>([]);
  const [communitiesLoading, setCommunitiesLoading] = useState(false);
  const [communityLoadError, setCommunityLoadError] = useState("");
  const [selectedCommunityId, setSelectedCommunityId] = useState("");
  useEffect(() => {
    setStep(1);
    setComplete(false);
    setFormError("");
    setLoginError("");
  }, [location.search]);
  useEffect(() => {
    if (loginMode) return;
    let active = true;
    setReligionsLoading(true);
    getChoiceCategoryOptions("religion")
      .then((options) => {
        if (active) {
          setReligions(options);
          setReligionLoadError("");
        }
      })
      .catch(() => {
        if (active) {
          setReligionLoadError(
            "Religion options could not be loaded. Refresh the page to try again.",
          );
        }
      })
      .finally(() => {
        if (active) setReligionsLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loginMode]);
  useEffect(() => {
    if (loginMode || !selectedReligionId) {
      setCommunities([]);
      setCommunitiesLoading(false);
      setCommunityLoadError("");
      return;
    }
    let active = true;
    setCommunitiesLoading(true);
    setCommunityLoadError("");
    getDependentChoiceOptions("caste", selectedReligionId)
      .then((options) => {
        if (active) setCommunities(options);
      })
      .catch(() => {
        if (active) {
          setCommunityLoadError(
            "Caste or community options could not be loaded. Select a different religion, then choose this one again to retry.",
          );
        }
      })
      .finally(() => {
        if (active) setCommunitiesLoading(false);
      });
    return () => {
      active = false;
    };
  }, [loginMode, selectedReligionId]);
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (step < 4) {
      setStep((current) => current + 1);
      setFormError("");
      return;
    }
    setComplete(true);
  };
  const steps = ["ABOUT YOU", "LOCATION", "ACCOUNT", "READY"];

  return (
    <>
      <main className="subpage register-page">
        <section className="relative overflow-hidden bg-linear-to-br from-surface-warm via-page-bg to-surface-gold py-8 md:py-12">
          <div className="pointer-events-none absolute -right-20 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full border border-line/70 md:block" />
          <div className="page-container page-container-inset relative">
            <span className="inline-flex rounded-full border border-line bg-white/70 px-4 py-2 text-[10px] font-bold tracking-widest text-maroon-800">
              ✦ &nbsp;{" "}
              {loginMode
                ? "WELCOME BACK TO BIBAHABD"
                : "YOUR JOURNEY TO THE RIGHT MATCH"}
            </span>
            <h2 className="my-5 max-w-3xl font-bondwell-serif text-[clamp(38px,5vw,62px)] font-bold leading-tight text-ink">
              {loginMode ? (
                <>
                  Welcome Back
                  <br />
                  <em className="text-maroon-800">to ShahiGhotok.com</em>
                </>
              ) : (
                <>
                  Create Your
                  <br />
                  <em className="text-maroon-800">
                    Perfect Matrimonial Profile
                  </em>
                </>
              )}
            </h2>
            <p className="max-w-2xl text-sm leading-7 text-muted">
              {loginMode
                ? "Sign in to continue your journey and manage your matrimonial profile securely."
                : "Your journey toward a meaningful connection starts here. Tell us a little about yourself, and we'll help you build your profile step by step."}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs font-semibold text-maroon-800">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} /> Private
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck size={15} /> Secure
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Heart size={15} fill="currentColor" />{" "}
                {loginMode ? "Member Access" : "Guided Registration"}
              </span>
            </div>
          </div>
        </section>
        <section className="bg-page-bg py-8 md:py-12">
          <div className="page-container page-container-inset">
            {!loginMode && (
              <ol
                className="mx-auto mb-8 grid max-w-250 grid-cols-4 gap-2"
                aria-label="Registration progress"
              >
                {steps.map((label, index) => (
                  <li
                    aria-current={step === index + 1 ? "step" : undefined}
                    className={`flex min-w-0 flex-col items-center gap-2 border-b-2 pb-3 text-center ${step >= index + 1 ? "border-maroon-800 text-maroon-800" : "border-line text-muted"}`}
                    key={label}
                  >
                    <span className="grid h-8 w-8 place-items-center rounded-full bg-current/10 text-xs font-bold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <small className="truncate text-[9px] font-bold tracking-wide">
                      {label}
                    </small>
                  </li>
                ))}
              </ol>
            )}

            <div
              className={`mx-auto grid max-w-350 items-start gap-6 lg:gap-10 ${loginMode ? "lg:grid-cols-[minmax(0,620px)] lg:justify-center" : "lg:grid-cols-[1.15fr_.85fr]"}`}
            >
              <div className="min-w-0 rounded-2xl border border-line bg-white p-5 shadow-[0_12px_36px_rgba(64,0,12,.08)] sm:p-8">
                {loginMode ? (
                  <form
                    className="space-y-5"
                    onSubmit={(event) => {
                      event.preventDefault();
                      setLoginError(
                        "Member sign-in is not connected to an authentication service yet.",
                      );
                    }}
                  >
                    <span className="inline-flex rounded-full bg-success-bg px-3 py-1.5 text-[9px] font-bold tracking-widest text-maroon-800">
                      MEMBER AREA
                    </span>
                    <h2 className="m-0 font-bondwell-serif text-2xl font-bold text-ink">
                      Sign In to Your Account
                    </h2>
                    <p className="text-xs leading-6 text-muted">
                      Access your profile, manage your membership, and continue
                      connecting with potential matches.
                    </p>
                    <div className="grid gap-4 sm:grid-cols-2">
                      <FormField label="Email Address">
                        <input
                          className={formControlClasses}
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="Enter your email"
                        />
                      </FormField>
                      <FormField label="Password">
                        <input
                          className={formControlClasses}
                          type="password"
                          required
                          autoComplete="current-password"
                          placeholder="Enter your password"
                        />
                      </FormField>
                    </div>
                    {loginError && (
                      <p
                        className="rounded-lg border border-danger-border bg-danger-bg p-3 text-xs text-danger-text"
                        role="alert"
                      >
                        {loginError}
                      </p>
                    )}
                    <div className="flex justify-end">
                      <button
                        className={`${buttonStyles.base} ${buttonStyles.primary}`}
                        type="submit"
                      >
                        Member Login <ArrowRight size={16} />
                      </button>
                    </div>
                    <p className="text-center text-xs text-muted">
                      New to ShahiGhotok.com?{" "}
                      <Link
                        className="font-semibold text-maroon-800 hover:underline"
                        to="/register"
                      >
                        Create your profile
                      </Link>
                    </p>
                  </form>
                ) : complete ? (
                  <div className="flex flex-col items-center py-10 text-center">
                    <span className="grid h-14 w-14 place-items-center rounded-full bg-success-bg text-success-text">
                      <Check size={25} />
                    </span>
                    <h2 className="mt-5 font-bondwell-serif text-2xl text-ink">
                      Profile information received
                    </h2>
                    <p className="mb-6 text-sm text-muted">
                      Your profile setup is ready for the next step.
                    </p>
                    <Link
                      className={`${buttonStyles.base} ${buttonStyles.primary}`}
                      to="/"
                    >
                      Return to Home <ArrowRight size={15} />
                    </Link>
                  </div>
                ) : (
                  <form className="space-y-5" onSubmit={onSubmit}>
                    <span className="inline-flex rounded-full bg-success-bg px-3 py-1.5 text-[9px] font-bold tracking-widest text-maroon-800">
                      STEP {String(step).padStart(2, "0")}{" "}
                      <span className="mx-1 text-success-border">/</span> 04
                    </span>
                    <div>
                      <h2 className="m-0 font-bondwell-serif text-2xl font-bold text-ink">
                        {
                          [
                            "Let's Start With You",
                            "Where Do You Call Home?",
                            "Secure Your Profile",
                            "Almost There",
                          ][step - 1]
                        }
                      </h2>
                      <p className="mt-2 text-xs leading-6 text-muted">
                        {
                          [
                            "Tell us about the person for whom this matrimonial profile is being created.",
                            "Help us understand where you are based and where you would like to meet someone.",
                            "Set up the details you'll use to securely access your profile.",
                            "Review your information and complete your registration.",
                          ][step - 1]
                        }
                      </p>
                    </div>
                    <fieldset
                      className="grid gap-4 border-0 p-0 sm:grid-cols-2"
                      hidden={step !== 1}
                      disabled={step !== 1}
                    >
                      <FormField label="Profile Created By">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select —
                          </option>
                          <option>Self</option>
                          <option>Father</option>
                          <option>Mother</option>
                          <option>Brother</option>
                          <option>Sister</option>
                          <option>Guardian</option>
                          <option>Other</option>
                        </select>
                      </FormField>
                      <FormField label="Looking For">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select —
                          </option>
                          <option>Bride</option>
                          <option>Groom</option>
                        </select>
                      </FormField>
                      <FormField label="First Name">
                        <input
                          className={formControlClasses}
                          required
                          placeholder="e.g. Ayesha"
                        />
                      </FormField>
                      <FormField label="Last Name">
                        <input
                          className={formControlClasses}
                          required
                          placeholder="e.g. Rahman"
                        />
                      </FormField>
                      <FormField label="Religion">
                        <select
                          className={formControlClasses}
                          required
                          value={selectedReligionId}
                          disabled={religionsLoading || Boolean(religionLoadError)}
                          onChange={(event) => {
                            setSelectedReligionId(event.target.value);
                            setSelectedCommunityId("");
                            setCommunities([]);
                          }}
                        >
                          <option value="" disabled>
                            {religionsLoading
                              ? "Loading religions..."
                              : "Select religion"}
                          </option>
                          {religions.map((religion) => (
                            <option key={religion.id} value={religion.id}>
                              {religion.label}
                            </option>
                          ))}
                        </select>
                        {religionLoadError && (
                          <span className="text-xs text-danger-text" role="alert">
                            {religionLoadError}
                          </span>
                        )}
                        {!religionsLoading &&
                          !religionLoadError &&
                          religions.length === 0 && (
                            <span className="text-xs text-muted" role="status">
                              No religions are currently available.
                            </span>
                          )}
                      </FormField>
                      <FormField label="Caste or Community">
                        <select
                          className={formControlClasses}
                          required
                          value={selectedCommunityId}
                          disabled={
                            !selectedReligionId ||
                            communitiesLoading ||
                            Boolean(communityLoadError)
                          }
                          onChange={(event) =>
                            setSelectedCommunityId(event.target.value)
                          }
                        >
                          <option value="" disabled>
                            {!selectedReligionId
                              ? "Select a religion first"
                              : communitiesLoading
                                ? "Loading communities..."
                                : "Select caste or community"}
                          </option>
                          {communities.map((community) => (
                            <option key={community.id} value={community.id}>
                              {community.label}
                            </option>
                          ))}
                        </select>
                        {communityLoadError && (
                          <span className="text-xs text-danger-text" role="alert">
                            {communityLoadError}
                          </span>
                        )}
                        {selectedReligionId &&
                          !communitiesLoading &&
                          !communityLoadError &&
                          communities.length === 0 && (
                            <span className="text-xs text-muted" role="status">
                              No communities are configured for this religion.
                            </span>
                          )}
                      </FormField>
                      <FormField
                        label="Date of Birth"
                        className="sm:col-span-2"
                      >
                        <span className="grid grid-cols-3 gap-2">
                          <select
                            className={formControlClasses}
                            aria-label="Birth year"
                            required
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Year
                            </option>
                            {Array.from({ length: 55 }, (_, i) => (
                              <option key={i}>{2008 - i}</option>
                            ))}
                          </select>
                          <select
                            className={formControlClasses}
                            aria-label="Birth month"
                            required
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Month
                            </option>
                            {Array.from({ length: 12 }, (_, i) => (
                              <option key={i}>
                                {new Date(2000, i).toLocaleString("en", {
                                  month: "long",
                                })}
                              </option>
                            ))}
                          </select>
                          <select
                            className={formControlClasses}
                            aria-label="Birth day"
                            required
                            defaultValue=""
                          >
                            <option value="" disabled>
                              Day
                            </option>
                            {Array.from({ length: 31 }, (_, i) => (
                              <option key={i}>{i + 1}</option>
                            ))}
                          </select>
                        </span>
                      </FormField>
                      <FormField label="Marital Status">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select —
                          </option>
                          <option>Never Married</option>
                          <option>Divorced</option>
                          <option>Widowed</option>
                        </select>
                      </FormField>
                      <FormField label="Education">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select —
                          </option>
                          <option>Bachelor</option>
                          <option>Masters</option>
                          <option>MBBS</option>
                          <option>PhD / Doctorate</option>
                          <option>Other</option>
                        </select>
                      </FormField>
                      <FormField label="Profession">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select —
                          </option>
                          <option>Engineer</option>
                          <option>Doctor</option>
                          <option>Teacher</option>
                          <option>Business</option>
                          <option>Other</option>
                        </select>
                      </FormField>
                    </fieldset>
                    <fieldset
                      className="grid gap-4 border-0 p-0 sm:grid-cols-2"
                      hidden={step !== 2}
                      disabled={step !== 2}
                    >
                      <FormField label="Country">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select Country
                          </option>
                          <option>Bangladesh</option>
                          <option>United Kingdom</option>
                          <option>United States</option>
                          <option>Canada</option>
                          <option>Australia</option>
                          <option>United Arab Emirates</option>
                        </select>
                      </FormField>
                      <FormField label="Division">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select Division
                          </option>
                          {[
                            "Dhaka",
                            "Chattogram",
                            "Rajshahi",
                            "Khulna",
                            "Barishal",
                            "Sylhet",
                            "Rangpur",
                            "Mymensingh",
                          ].map((x) => (
                            <option key={x}>{x}</option>
                          ))}
                        </select>
                      </FormField>
                      <FormField label="District">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select District
                          </option>
                          {[
                            "Dhaka",
                            "Chattogram",
                            "Sylhet",
                            "Khulna",
                            "Rajshahi",
                            "Bagerhat",
                            "Cumilla",
                          ].map((x) => (
                            <option key={x}>{x}</option>
                          ))}
                        </select>
                      </FormField>
                      <FormField label="Current City">
                        <input
                          className={formControlClasses}
                          required
                          placeholder="City / Town"
                        />
                      </FormField>
                      <FormField label="Nationality">
                        <input
                          className={formControlClasses}
                          required
                          placeholder="Nationality"
                        />
                      </FormField>
                      <FormField label="Height">
                        <select
                          className={formControlClasses}
                          required
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Select Height
                          </option>
                          {Array.from({ length: 26 }, (_, i) => (
                            <option
                              key={i}
                            >{`${4 + Math.floor(i / 12)}'${i % 12}"`}</option>
                          ))}
                        </select>
                      </FormField>
                    </fieldset>
                    <fieldset
                      className="grid gap-4 border-0 p-0 sm:grid-cols-2"
                      hidden={step !== 3}
                      disabled={step !== 3}
                    >
                      <FormField label="Email Address">
                        <input
                          className={formControlClasses}
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="Enter your email"
                        />
                      </FormField>
                      <FormField label="Mobile Number">
                        <input
                          className={formControlClasses}
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="+880 1XXX XXXXXX"
                        />
                      </FormField>
                      <FormField label="Password">
                        <input
                          className={formControlClasses}
                          type="password"
                          required
                          minLength={8}
                          autoComplete="new-password"
                          placeholder="Create a password"
                        />
                      </FormField>
                      <FormField label="Confirm Password">
                        <input
                          className={formControlClasses}
                          type="password"
                          required
                          minLength={8}
                          autoComplete="new-password"
                          placeholder="Re-enter password"
                        />
                      </FormField>
                      <FormField
                        label="Security Code"
                        className="sm:col-span-2"
                      >
                        <span className="grid grid-cols-[auto_auto_1fr] gap-2">
                          <strong className="grid h-11 min-w-20 place-items-center rounded-lg bg-ink font-mono tracking-[.25em] text-white">
                            7K4P
                          </strong>
                          <button
                            className="grid h-11 w-11 place-items-center rounded-lg border border-line text-lg text-maroon-800 hover:bg-surface-warm"
                            type="button"
                            aria-label="Refresh security code"
                            onClick={() =>
                              setFormError(
                                "Enter the security code shown to continue.",
                              )
                            }
                          >
                            ↻
                          </button>
                          <input
                            className={formControlClasses}
                            aria-label="Enter security code"
                            required
                            placeholder="Enter Code"
                          />
                        </span>
                      </FormField>
                    </fieldset>
                    {step === 4 && (
                      <div className="rounded-xl bg-surface-warm p-6 text-center">
                        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-success-bg text-success-text">
                          <Check size={30} />
                        </span>
                        <h3 className="mt-4 font-bondwell-serif text-xl text-ink">
                          You're almost ready
                        </h3>
                        <p className="mx-auto max-w-lg text-sm leading-6 text-muted">
                          Your profile details are ready to be submitted for
                          verification. You can go back to review earlier steps
                          if needed.
                        </p>
                        <div className="mt-4 inline-flex items-center gap-2 text-xs text-maroon-800">
                          <ShieldCheck size={17} /> Your information will be
                          kept private and secure.
                        </div>
                      </div>
                    )}
                    {formError && (
                      <p
                        className="rounded-lg border border-danger-border bg-danger-bg p-3 text-xs text-danger-text"
                        role="alert"
                      >
                        {formError}
                      </p>
                    )}
                    <div className="flex items-center justify-between border-t border-line-light pt-5">
                      {step > 1 && (
                        <button
                          className="rounded-full border border-line px-5 py-3 text-xs font-bold text-maroon-800 transition hover:bg-surface-warm"
                          type="button"
                          onClick={() => {
                            setStep(step - 1);
                            setFormError("");
                          }}
                        >
                          Back
                        </button>
                      )}
                      <Button className="ml-auto" type="submit">
                        {step === 4 ? "Create My Profile" : "Continue"}{" "}
                        <ArrowRight size={16} />
                      </Button>
                    </div>
                    <p className="text-center text-[10px] leading-5 text-muted">
                      By continuing, you agree to our Terms &amp; Conditions and
                      Privacy Policy.
                    </p>
                  </form>
                )}
              </div>
              <aside
                className="rounded-2xl border border-line bg-white p-6 text-ink shadow-[0_12px_36px_rgba(64,0,12,.05)] sm:p-7"
                hidden={loginMode}
              >
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-success-bg text-success-text">
                  <Sparkles size={22} />
                </span>
                <h3 className="mt-5 font-bondwell-serif text-xl font-bold text-ink">
                  Every Great Match Starts With A Great Profile
                </h3>
                <p className="mt-2 text-xs leading-6 text-muted">
                  Detailed information helps our matching engine find the most
                  meaningful connections. The more we know, the better we can
                  help you discover the right person.
                </p>
                <div className="my-5 border-t border-line" />
                <span className="text-[9px] font-bold tracking-widest text-maroon-800">
                  WHY COUPLES TRUST BIBAHABD
                </span>
                <div className="mt-4 space-y-3">
                  {[
                    [BadgeCheck, "Guided Registration"],
                    [ShieldCheck, "Privacy Protected"],
                    [LockKeyhole, "Secure Information"],
                    [Sparkles, "Premium Matchmaking"],
                  ].map(([Icon, label]) => {
                    const SideIcon = Icon as typeof BadgeCheck;
                    return (
                      <div
                        className="flex items-center gap-3 text-xs font-medium text-muted"
                        key={String(label)}
                      >
                        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-surface-warm text-maroon-800">
                          <SideIcon size={15} />
                        </span>
                        {String(label)}
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6 grid grid-cols-2 divide-x divide-line rounded-xl bg-surface-warm py-4 text-center">
                  <span className="flex flex-col gap-1">
                    <strong className="font-bondwell-serif text-xl text-ink">
                      500K+
                    </strong>
                    <small className="text-[9px] text-muted">
                      Active Profiles
                    </small>
                  </span>
                  <span className="flex flex-col gap-1">
                    <strong className="font-bondwell-serif text-xl text-ink">
                      5K+
                    </strong>
                    <small className="text-[9px] text-muted">
                      Successful Matches
                    </small>
                  </span>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
