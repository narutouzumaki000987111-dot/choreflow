import Link from "next/link";
import { MarketingNav } from "@/components/marketing/nav";
import { MarketingFooter } from "@/components/marketing/footer";
import { RotationVisual } from "@/components/marketing/rotation-visual";
import { Button } from "@/components/ui/button";
import { Shuffle, CalendarDays, ShoppingCart, ArrowRight } from "lucide-react";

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
    icon: ShoppingCart,
    title: "Shopping & bills",
    body: "One shared list, and bills split automatically per person.",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <MarketingNav />

      {/* Hero */}
      <section className="mx-auto max-w-5xl w-full px-6 pt-24 pb-24 md:pt-32 md:pb-32 grid md:grid-cols-2 gap-16 items-center">
        <div className="text-center md:text-left">
          <h1 className="text-[38px] leading-[1.1] md:text-[52px] font-bold tracking-tight mb-5">
            Chores, split fairly.
          </h1>
          <p className="text-lg text-muted max-w-md mx-auto md:mx-0 mb-9 leading-relaxed">
            ChoreFlow rotates household chores automatically, so nobody has to keep score.
          </p>
          <div className="flex flex-wrap justify-center md:justify-start gap-3">
            <Link href="/register">
              <Button size="lg">
                Start for free <ArrowRight size={18} />
              </Button>
            </Link>
          </div>
        </div>
        <RotationVisual />
      </section>

      {/* Features */}
      <section id="features" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid sm:grid-cols-3 gap-10">
            {features.map((f) => (
              <div key={f.title} className="text-center sm:text-left">
                <div className="h-10 w-10 rounded-xl bg-[color-mix(in_srgb,var(--primary)_8%,transparent)] flex items-center justify-center mb-4 mx-auto sm:mx-0">
                  <f.icon size={18} className="text-primary" />
                </div>
                <h3 className="font-semibold mb-1.5">{f.title}</h3>
                <p className="text-sm text-muted leading-relaxed">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20 text-center">
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight mb-4">
            Set up your house in under two minutes.
          </h2>
          <p className="text-muted mb-8">Free for households up to four people.</p>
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
