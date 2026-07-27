import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border mt-24">
      <div className="mx-auto max-w-6xl px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2">
          <p className="font-semibold text-lg mb-2">ChoreFlow</p>
          <p className="text-sm text-muted max-w-xs">
            The calm way for shared houses to split chores fairly — no arguments, no spreadsheets.
          </p>
        </div>
        <div>
          <p className="text-sm font-semibold mb-3">Product</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><a href="#features" className="hover:text-foreground">Features</a></li>
            <li><a href="#pricing" className="hover:text-foreground">Pricing</a></li>
            <li><Link href="/login" className="hover:text-foreground">Log in</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold mb-3">Company</p>
          <ul className="space-y-2 text-sm text-muted">
            <li><a href="#faq" className="hover:text-foreground">FAQ</a></li>
            <li><a href="#" className="hover:text-foreground">Privacy</a></li>
            <li><a href="#" className="hover:text-foreground">Terms</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-muted">
        © {new Date().getFullYear()} ChoreFlow. Built for households that share everything — including the chores.
      </div>
    </footer>
  );
}
