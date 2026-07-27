import Link from "next/link";

export function MarketingFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto max-w-5xl px-6 py-8 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} ChoreFlow
        </p>
        <div className="flex items-center gap-6 text-sm text-muted">
          <a href="#features" className="hover:text-foreground">Features</a>
          <Link href="/login" className="hover:text-foreground">Log in</Link>
          <Link href="/register" className="hover:text-foreground">Sign up</Link>
        </div>
      </div>
    </footer>
  );
}
