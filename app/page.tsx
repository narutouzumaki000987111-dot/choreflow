import Link from "next/link";
import { MarketingNav } from "@/components/marketing/nav";
import { MarketingFooter } from "@/components/marketing/footer";
import { RotationVisual } from "@/components/marketing/rotation-visual";
import { Button } from "@/components/ui/button";
import {
  Shuffle,
  CalendarDays,
  Trophy,
  ShoppingCart,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Shuffle,
    title: "Fair auto-rotation",
    body: "Chores rotate on their own — nobody gets stuck with the same one every week.",
  },
  {
    icon: CalendarDays,
    title: "One shared calendar",
    body: "Every chore, on every day, colour-coded by room.",
  },
  {
    icon: Trophy,
    title: "Points & streaks",
    body: "Completing chores builds a streak — and a friendly leaderboard.",
  },
  {
    icon: ShoppingCart,
    title: "Shopping & bills",
    body: "One shared list, and bills split automatically per person.",
  },
];

const steps = [
  { n: "01", title: "Create your house", body: "Set it up in a minute, invite housemates with a code." },
  { n: "02", title: "Add your chores", body: "Set how often each one repeats." },
  { n: "03", title: "Let it rotate", body: "You just get a nudge when it's your turn." },
];

const faqs = [
  { q: "How does the rotation stay fair?", a: "ChoreFlow assigns each chore to whoever has the lightest recent load, and never the same person twice in a row if someone else is available." },
  { q: "Do I need a credit card to try it?", a: "No. The Free plan covers small households indefinitely." },
  { q: "Can I override an assignment?", a: "Yes — any member can manually reassign a chore at any time." },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MarketingNav />

      {/* Hero */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-20 md:pt-28 md:pb-28 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h1 className="text-[36px] leading-[1.1] md:text-[48px] font-bold tracking-tight mb-5">
            Chores, split fairly.
          </h1>
          <p className="text-lg text-muted max-w-md mb-8 leading-relaxed">
            ChoreFlow rotates household chores automatically, so nobody has to keep score.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link href="/register">
              <Button size="lg">
                Start for free <ArrowRight size={18} />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button size="lg" variant="ghost">See how it works</Button>
            </a>
          </div>
        </div>
        <RotationVisual />
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid sm:grid-cols-2 gap-x-10 gap-y-10">
            {features.map((f) => (
              <div key={f.title} className="flex gap-4">
                <div className="h-10 w-10 rounded-xl bg-[color-mix(in_srgb,var(--primary)_8%,transparent)] flex items-center justify-center shrink-0">
                  <f.icon size={18} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{f.title}</h3>
                  <p className="text-sm text-muted leading-relaxed">{f.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-2xl font-bold tracking-tight mb-12">
            Set up once. It runs itself from there.
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {steps.map((s) => (
              <div key={s.n}>
                <span className="text-sm font-semibold text-primary">{s.n}</span>
                <h3 className="font-semibold text-lg mt-2 mb-1.5">{s.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{s.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-2xl font-bold tracking-tight mb-12">Simple pricing</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { name: "Free", price: "€0", features: ["Up to 4 members", "Unlimited chores"] },
              { name: "Household", price: "€4/mo", features: ["Up to 10 members", "Bill splitting"] },
              { name: "Community", price: "Let's talk", features: ["Unlimited members", "Multiple houses"] },
            ].map((p) => (
              <div key={p.name} className="border border-border rounded-2xl p-6">
                <h3 className="font-semibold mb-1">{p.name}</h3>
                <p className="text-2xl font-bold mb-4">{p.price}</p>
                <ul className="space-y-2 mb-6">
                  {p.features.map((f) => (
                    <li key={f} className="text-sm text-muted">{f}</li>
                  ))}
                </ul>
                <Link href="/register">
                  <Button variant="outline" size="sm" className="w-full">Get started</Button>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="border-t border-border">
        <div className="mx-auto max-w-2xl px-6 py-20">
          <h2 className="text-2xl font-bold tracking-tight mb-10">Questions, answered</h2>
          <div className="divide-y divide-border">
            {faqs.map((f) => (
              <details key={f.q} className="group py-4">
                <summary className="cursor-pointer list-none flex items-center justify-between font-medium">
                  {f.q}
                  <span className="text-muted transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="text-sm text-muted mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
            Ready to stop keeping score in your head?
          </h2>
          <p className="text-muted max-w-md mx-auto mb-8">
            Free for households up to four people.
          </p>
          <Link href="/register">
            <Button size="lg">
              Create your house <ArrowRight size={18} />
            </Button>
          </Link>
        </div>
      </section>

      <MarketingFooter />
    </div>
  );
}
