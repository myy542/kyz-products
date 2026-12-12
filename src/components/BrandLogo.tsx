import Link from "next/link";

interface BrandLogoProps {
  variant?: "light" | "dark";
  href?: string;
  portalLabel?: string;
}

export function BrandLogo({
  variant = "dark",
  href = "/",
  portalLabel,
}: BrandLogoProps) {
  const isLight = variant === "light";

  return (
    <Link
      href={href}
      className="inline-flex items-center gap-3 group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg"
    >
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition-transform duration-200 group-hover:scale-105 ${
          isLight
            ? "bg-blue-600/20 border-blue-400/30 text-blue-400"
            : "bg-slate-900 border-slate-800 text-white shadow-sm"
        }`}
      >
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          {/* Precision concentric seal & keyway mark */}
          <circle
            cx="16"
            cy="16"
            r="11.5"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeDasharray="56 12"
          />
          <circle
            cx="16"
            cy="16"
            r="6.2"
            stroke="#3B82F6"
            strokeWidth="2.2"
          />
          <circle cx="16" cy="16" r="2.2" fill="#3B82F6" />
          <path
            d="M16 2.5V6M16 26V29.5M2.5 16H6M26 16H29.5"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </div>
      <div className="flex flex-col leading-none">
        <div className="flex items-baseline gap-1.5">
          <span
            className={`text-lg font-extrabold tracking-tight ${
              isLight ? "text-white" : "text-slate-950"
            }`}
          >
            KYZ
          </span>
          <span
            className={`text-sm font-semibold tracking-wide uppercase ${
              isLight ? "text-blue-400" : "text-blue-600"
            }`}
          >
            {portalLabel ?? "Industrial"}
          </span>
        </div>
        <span
          className={`text-[10px] font-mono tracking-widest uppercase mt-0.5 ${
            isLight ? "text-slate-400" : "text-slate-500"
          }`}
        >
          Sealing Systems
        </span>
      </div>
    </Link>
  );
}
