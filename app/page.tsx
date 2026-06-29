import CTAButton from "@/components/CTAButton";
import CountdownTimer from "@/components/CountdownTimer";
import FAQItem from "@/components/FAQItem";
import FadeIn from "@/components/FadeIn";
import Hero from "@/components/Hero";
import HowMayaWorks from "@/components/HowMayaWorks";
import PhoneMockup from "@/components/PhoneMockup";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import SocialProofToast from "@/components/SocialProofToast";
import StatCounter from "@/components/StatCounter";
import StickyCTABar from "@/components/StickyCTABar";
import TiltCard from "@/components/TiltCard";
import { FREE_DEMO_URL, PRIORITY_ACCESS_URL } from "@/lib/links";

/* ---------- Inline icons ---------- */

function PhoneIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function TrendDownIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-6 w-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 18 13.5 8.5 8.5 13.5 1 6" />
      <polyline points="17 18 23 18 23 12" />
    </svg>
  );
}

/* ---------- Data ---------- */

const painPoints = [
  {
    icon: <PhoneIcon />,
    title: "Missed calls = lost patients",
    body: "Every unanswered call is a patient who books with the clinic down the road instead.",
  },
  {
    icon: <MoonIcon />,
    title: "40% of patients call after hours",
    body: "Your team goes home. Your competitor's AI doesn't. Those patients are choosing elsewhere.",
  },
  {
    icon: <PeopleIcon />,
    title: "Reception staff stretched thin",
    body: "Your team is managing calls, check-ins, and admin simultaneously. Something always slips.",
  },
  {
    icon: <TrendDownIcon />,
    title: "Revenue leaking invisibly",
    body: "You don't see missed calls as lost revenue — but at £300+ per new patient, it adds up fast.",
  },
];

const benefits = [
  { title: "24/7 call answering", body: "No more after-hours voicemails. Maya is always on." },
  { title: "Direct diary booking", body: "Patients booked in real time, straight into your system." },
  { title: "Missed-call recovery", body: "Maya follows up within minutes — most patients are recovered same day." },
  { title: "Appointment reminders", body: "Automated reminders reduce no-shows without any staff effort." },
  { title: "Full call transcripts", body: "Every conversation logged and searchable in your dashboard." },
  { title: "Live in 48 hours", body: "From sign-up to live — setup is handled entirely by our team." },
];

const priorityChecklist = [
  "Direct onboarding call with our setup team",
  "Maya personalised to your clinic name, services, and tone of voice",
  "Live within 48 hours of your onboarding call — guaranteed",
  "£100 credited in full to Month 1 subscription",
  "No long-term contract — cancel any time after Month 1",
];

const faqs = [
  {
    question: "Do I need any technical skills?",
    answer:
      "None at all. Our team handles the entire setup for you — you just tell us about your clinic and Maya is live within 48 hours.",
  },
  {
    question: "Which practice management systems do you integrate with?",
    answer:
      "We integrate with most UK dental practice management software. We confirm compatibility on your onboarding call before anything goes live.",
  },
  {
    question: "How quickly can Maya go live?",
    answer:
      "Within 48 hours of your onboarding call. Priority Access books you straight into our calendar so there's no waitlist.",
  },
  {
    question: "What happens after the first month?",
    answer:
      "You move onto a simple monthly plan. No long-term contract — cancel any time after Month 1.",
  },
  {
    question: "Will Maya sound robotic to our patients?",
    answer:
      "No. Maya is trained on natural conversational English and is configured to match your clinic's tone. Most patients cannot tell the difference from a human receptionist.",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden">
      <ScrollProgressBar />
      <SocialProofToast />
      <StickyCTABar />

      {/* SECTION 1 — HERO */}
      <Hero />

      {/* SECTION 2 — PAIN POINTS */}
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-4xl font-normal sm:text-5xl">
              What&apos;s costing your clinic right now?
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Every one of these is happening while your phone rings out.
            </p>
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2">
            {painPoints.map((point, i) => (
              <FadeIn key={point.title} delay={i * 0.1}>
                <TiltCard className="h-full rounded-2xl border border-line bg-card p-6 hover:border-accent/50">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                    {point.icon}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {point.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {point.body}
                  </p>
                </TiltCard>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3 — HOW MAYA WORKS */}
      <section id="how-maya-works" className="scroll-mt-20 px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-6xl">
          <FadeIn className="mx-auto max-w-2xl text-center">
            <h2 className="font-serif text-4xl font-normal sm:text-5xl">
              How Maya turns missed calls into booked patients
            </h2>
            <p className="mt-4 text-base text-muted sm:text-lg">
              Smart, simple, and live in 48 hours.
            </p>
          </FadeIn>
          <FadeIn className="mt-12">
            <HowMayaWorks />
          </FadeIn>
        </div>
      </section>

      {/* SECTION 4 — BENEFITS GRID */}
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-5xl">
          <FadeIn className="text-center">
            <h2 className="font-serif text-4xl font-normal sm:text-5xl">
              Everything you get from day one
            </h2>
          </FadeIn>
          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {benefits.map((benefit, i) => (
              <FadeIn key={benefit.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-line bg-card p-6 transition-colors duration-200 hover:border-accent/30">
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/10 text-accent">
                    ✓
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-white">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {benefit.body}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5 — STATS BAR */}
      <section className="px-6 py-16 sm:py-20">
        <FadeIn className="mx-auto max-w-5xl">
          <div className="rounded-3xl border border-line bg-card px-6 py-12 sm:px-12">
            <div className="grid gap-10 sm:grid-cols-3 sm:gap-6">
              <StatCounter value={98} suffix="%" label="Calls answered, day or night" />
              <StatCounter value={40} suffix="+" label="Appointments recovered per month on average" />
              <StatCounter value={48} suffix="hrs" label="From sign-up to Maya going live" />
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 6 — PRIORITY ACCESS */}
      <section id="priority-access" className="scroll-mt-20 px-6 py-20 sm:py-28">
        <FadeIn className="mx-auto mb-12 max-w-2xl">
          <CountdownTimer />
        </FadeIn>
        <FadeIn className="relative mx-auto max-w-2xl">
          <div
            className="teal-glow pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[500px] w-[600px] -translate-x-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <div className="overflow-hidden rounded-3xl border border-line border-l-4 border-l-accent bg-card p-8 shadow-glow sm:p-12">
            <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 text-xs font-medium text-accent">
              Limited availability
            </span>
            <h2 className="mt-5 font-serif text-4xl font-normal sm:text-5xl">
              Priority Access — £100
            </h2>
            <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
              Skip the standard waitlist. Book directly into our calendar and
              have Maya live in your clinic within 48 hours. Your £100 is fully
              credited against your first month — it costs you nothing extra.
            </p>
            <ul className="mt-8 space-y-4">
              {priorityChecklist.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-accent/15 text-sm text-accent">
                    ✓
                  </span>
                  <span className="text-sm leading-relaxed text-white sm:text-base">
                    {item}
                  </span>
                </li>
              ))}
            </ul>

            <p className="mt-6 flex items-center gap-2 text-xs text-muted">
              <span className="h-2 w-2 rounded-full bg-accent animate-dot-pulse" />
              2 people viewing this right now
            </p>

            <div className="mt-6">
              <CTAButton
                label="Secure Your Priority Slot — £100"
                href={PRIORITY_ACCESS_URL}
                fullWidth
              />
              <p className="mt-4 text-center text-sm text-muted">
                You&apos;ll confirm your slot on our secure booking page.
              </p>
              <p className="mt-2 text-center text-sm">
                <a
                  href={FREE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-accent transition-opacity hover:opacity-80"
                >
                  Or book a free demo first →
                </a>
              </p>
            </div>
          </div>
        </FadeIn>
      </section>

      {/* SECTION 7 — CONFIDENCE + FAQ */}
      <section className="px-6 py-20 sm:py-28">
        <div className="mx-auto max-w-2xl">
          <FadeIn className="text-center">
            <h2 className="font-serif text-4xl font-normal leading-tight sm:text-5xl">
              Bring Maya into your clinic with confidence
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-muted">
              Maya is ready to answer your phones from day one. No hassle, no
              delays — our team sets everything up for you and you&apos;re live
              within 48 hours.
            </p>
          </FadeIn>
          <FadeIn className="mt-10 space-y-3">
            {faqs.map((faq) => (
              <FAQItem
                key={faq.question}
                question={faq.question}
                answer={faq.answer}
              />
            ))}
          </FadeIn>
          <FadeIn className="mt-10 flex justify-center">
            <CTAButton
              label="Book a free demo"
              href={FREE_DEMO_URL}
              variant="ghost"
              arrow
            />
          </FadeIn>
        </div>
      </section>

      {/* SECTION 8 — PHONE MOCKUP */}
      <section className="px-6 py-20 sm:py-28">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-normal sm:text-5xl">
            See Maya at work
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base text-muted">
            Every call answered, every booking logged, every follow-up sent —
            right from your pocket.
          </p>
        </FadeIn>
        <FadeIn className="mt-14 flex justify-center">
          <PhoneMockup />
        </FadeIn>
      </section>

      {/* SECTION 9 — FINAL CTA STRIP */}
      <section className="border-t border-accent/20 px-6 py-24 sm:py-32">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="font-serif text-4xl font-normal sm:text-5xl">
            Ready to stop missing patients?
          </h2>
          <p className="mt-4 text-base text-muted sm:text-lg">
            Join the UK dental clinics already recovering lost revenue with Maya.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <CTAButton label="Get Priority Access — £100" href={PRIORITY_ACCESS_URL} />
            <CTAButton label="Book a free demo" href={FREE_DEMO_URL} variant="ghost" />
          </div>
          <p className="mt-4 text-sm text-muted">
            48-hour setup. £100 credited to Month 1. Cancel any time.
          </p>
        </FadeIn>
      </section>
    </main>
  );
}
