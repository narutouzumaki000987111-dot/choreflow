import Link from "next/link";
import { MarketingNav } from "@/components/marketing/nav";
import { MarketingFooter } from "@/components/marketing/footer";
import { RotationVisual } from "@/components/marketing/rotation-visual";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Shuffle,
  CalendarDays,
  Trophy,
  ShoppingCart,
  Receipt,
  BarChart3,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Shuffle,
    title: "Fair auto-rotation",
    body: "Chores rotate on their own — no one gets stuck doing dishes three weeks running, and the engine skips whoever's away.",
  },
  {
    icon: CalendarDays,
    title: "One shared calendar",
    body: "Every chore, on every day, colour-coded by room. See the whole week without asking in the group chat.",
  },
  {
    icon: Trophy,
    title: "Points, streaks, and a leaderboard",
    body: "Completing chores earns points and builds a streak. Someone becomes Weekly Champion — bragging rights included.",
  },
  {
    icon: ShoppingCart,
    title: "Shared shopping list",
    body: "Add what's needed, claim what you're buying, tick it off. No more three bottles of the same washing-up liquid.",
  },
  {
    icon: Receipt,
    title: "Bill splitting",
    body: "Rent, electricity, internet — split equally or custom, with a clear record of who's paid and who hasn't.",
  },
  {
    icon: BarChart3,
    title: "Household stats",
    body: "See completion rates, who's most active, and what's overdue — at a glance, every week.",
  },
];

const steps = [
  { n: "01", title: "Create your house", body: "Set it up in a minute, then invite your housemates with a code or a link." },
  { n: "02", title: "Add your chores", body: "Kitchen, bins, bathroom — set how often each one repeats and how long it takes." },
  { n: "03", title: "Let it rotate", body: "ChoreFlow assigns fairly from there. You just get a nudge when it's your turn." },
];

const testimonials = [
  { name: "Priya, Galway", quote: "We stopped arguing about the bins the week we started using this. It just rotates and nobody has to remember." },
  { name: "The Rowan House, Cork", quote: "Six of us share a house — the leaderboard turned chores into something people actually check." },
  { name: "Marco, Dublin", quote: "The shopping list alone paid for itself. We used to buy three of everything." },
];

const plans = [
  { name: "Free", price: "€0", tagline: "For small households", features: ["Up to 4 members", "Unlimited chores", "Shared calendar"] },
  { name: "Household", price: "€4", tagline: "Per house, per month", features: ["Up to 10 members", "Bill splitting", "Stats & leaderboard"], highlighted: true },
  { name: "Community", price: "Let's talk", tagline: "For hostels & co-ops", features: ["Unlimited members", "Multiple houses", "Priority support"] },
];

const faqs = [
  { q: "How does the rotation actually stay fair?", a: "Every completed chore is logged. When a recurring chore comes due, ChoreFlow assigns it to whoever in the house has the lightest recent load — and never the same person twice in a row if there's someone else available." },
  { q: "Can someone be marked unavailable?", a: "Yes — mark yourself away and the rotation engine skips you until you're back, without breaking the fairness count." },
  { q: "Do I need a credit card to try it?", a: "No. The Free plan covers small households indefinitely — no card required." },
  { q: "Can I override an assignment?", a: "Any member can manually reassign a chore. The engine takes that into account so the rotation stays fair afterwards." },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MarketingNav />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-[color-mix(in_srgb,var(--primary)_6%,transparent)] to-transparent" />
        <div className="mx-auto max-w-6xl px-6 pt-16 pb-24 md:pt-24 md:pb-32 grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex items-center rounded-full border border-border px-3 py-1 text-xs font-medium text-muted mb-6">
              Now with fair auto-rotation
            </span>
            <h1 className="text-[40px] leading-[1.05] md:text-[56px] font-bold tracking-tight mb-6">
              Chores, split fairly.
              <br />
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Every single time.
              </span>
            </h1>
            <p className="text-lg text-muted max-w-lg mb-8">
              ChoreFlow rotates household chores automatically, tracks who&apos;s done what, and turns
              the weekly clean-up into something your house actually keeps up with.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/register">
                <Button size="lg">
                  Start for free <ArrowRight size={18} />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button size="lg" variant="outline">See how it works</Button>
              </a>
            </div>
          </div>
          <RotationVisual />
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-6xl px-6 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            ["12,400+", "Chores completed"],
            ["3,100+", "Households"],
            ["94%", "On-time completion"],
            ["4.8/5", "Average rating"],
          ].map(([stat, label]) => (
            <div key={label}>
              <p className="text-3xl font-bold tracking-tight">{stat}</p>
              <p className="text-sm text-muted mt-1">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-6xl px-6 py-24">
        <div className="max-w-2xl mb-14">
          <h2 className="text-3xl md:text-[36px] font-bold tracking-tight mb-4">
            Everything a shared house actually needs
          </h2>
          <p className="text-muted text-lg">
            Not another generic to-do app — built specifically around the friction of living with other people.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {features.map((f) => (
            <Card key={f.title} className="p-7 hover:-translate-y-1 hover:card-shadow-lift transition-all duration-300">
              <div className="h-11 w-11 rounded-2xl bg-[color-mix(in_srgb,var(--primary)_10%,transparent)] flex items-center justify-center mb-5">
                <f.icon size={20} className="text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">{f.title}</h3>
              <p className="text-sm text-muted leading-relaxed">{f.body}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-surface border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl md:text-[36px] font-bold tracking-tight mb-14 text-center">
            Set up once. It runs itself from there.
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((s) => (
              <div key={s.n} className="relative">
                <span className="text-5xl font-bold text-[color-mix(in_srgb,var(--primary)_18%,transparent)]">{s.n}</span>
                <h3 className="font-semibold text-xl mt-3 mb-2">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl md:text-[36px] font-bold tracking-tight mb-14 text-center">
          Loved by houses who were sick of arguing
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <Card key={t.name} className="p-7">
              <p className="text-foreground leading-relaxed mb-5">&ldquo;{t.quote}&rdquo;</p>
              <p className="text-sm font-medium text-muted">{t.name}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="bg-surface border-y border-border">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <h2 className="text-3xl md:text-[36px] font-bold tracking-tight mb-14 text-center">
            Simple pricing, per house
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {plans.map((p) => (
              <Card
                key={p.name}
                className={`p-8 flex flex-col ${p.highlighted ? "border-primary card-shadow-lift md:-translate-y-3" : ""}`}
              >
                {p.highlighted && (
                  <span className="text-xs font-semibold text-primary mb-3">MOST POPULAR</span>
                )}
                <h3 className="font-semibold text-xl mb-1">{p.name}</h3>
                <p className="text-sm text-muted mb-4">{p.tagline}</p>
                <p className="text-4xl font-bold mb-6">{p.price}</p>
                <ul className="space-y-2.5 mb-8 flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="text-sm text-muted flex gap-2">
                      <span className="text-secondary">✓</span> {f}
                    </li>
                  ))}
                </ul>
                <Link href="/register">
                  <Button variant={p.highlighted ? "primary" : "outline"} className="w-full">
                    Get started
                  </Button>
                </Link>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="mx-auto max-w-3xl px-6 py-24">
        <h2 className="text-3xl md:text-[36px] font-bold tracking-tight mb-10 text-center">
          Questions, answered
        </h2>
        <div className="space-y-3">
          {faqs.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-border bg-surface p-5 card-shadow">
              <summary className="cursor-pointer list-none flex items-center justify-between font-medium">
                {f.q}
                <span className="text-muted transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="text-sm text-muted mt-3 leading-relaxed">{f.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="rounded-[32px] bg-gradient-to-br from-primary to-accent p-14 text-center text-white">
          <h2 className="text-3xl md:text-[40px] font-bold tracking-tight mb-4">
            Ready to stop keeping score in your head?
          </h2>
          <p className="text-white/85 max-w-xl mx-auto mb-8">
            Set up your house in under two minutes. Free for households up to four people.
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="!bg-white !text-primary hover:!brightness-95">
              Create your house <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
