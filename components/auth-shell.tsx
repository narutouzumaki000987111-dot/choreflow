import Link from "next/link";
import { Sparkles } from "lucide-react";

export function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  footer: React.ReactNode;
}) {
  return (
    <div className="min-h-screen grid md:grid-cols-2">
      <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-primary to-accent p-12 text-white">
        <Link href="/" className="flex items-center gap-2 font-semibold text-lg">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-white/15">
            <Sparkles size={16} />
          </span>
          ChoreFlow
        </Link>
        <div>
          <p className="text-2xl font-semibold leading-snug mb-3">
            &ldquo;We stopped arguing about the bins the week we started using this.&rdquo;
          </p>
          <p className="text-white/70 text-sm">Priya, Galway</p>
        </div>
        <p className="text-white/60 text-xs">© {new Date().getFullYear()} ChoreFlow</p>
      </div>

      <div className="flex items-center justify-center p-8">
        <div className="w-full max-w-sm">
          <h1 className="text-2xl font-bold tracking-tight mb-1">{title}</h1>
          <p className="text-muted text-sm mb-8">{subtitle}</p>
          {children}
          <div className="mt-6 text-sm text-muted text-center">{footer}</div>
        </div>
      </div>
    </div>
  );
}
