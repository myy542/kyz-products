import Link from "next/link";

interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumb: string;
  action?: React.ReactNode;
}

export default function PageHeader({
  eyebrow,
  title,
  description,
  breadcrumb,
  action,
}: PageHeaderProps) {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white border-b border-slate-800">
      <div className="absolute inset-0 bg-engineering-grid opacity-70" aria-hidden="true" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
              <Link href="/" className="hover:text-white transition">
                Home
              </Link>
              <span>/</span>
              <span className="text-blue-400">{breadcrumb}</span>
            </div>
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-blue-400">
              {eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
              {title}
            </h1>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {description}
            </p>
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
    </section>
  );
}
