import Link from "next/link";
import type { ReactNode } from "react";

export function SectionHead({ kicker, title, children, link }: { kicker?: string; title: ReactNode; children?: ReactNode; link?: { href: string; label: string } }) {
  return (
    <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div className="max-w-2xl">
        {kicker && <p className="t-kicker text-red">{kicker}</p>}
        <h2 className="t-h2 mt-2">{title}</h2>
        {children && <p className="t-lede mt-3 text-muted">{children}</p>}
      </div>
      {link && (
        <Link href={link.href} className="inline-flex min-h-12 items-center text-lg font-bold text-red underline-offset-4 hover:underline">
          {link.label} →
        </Link>
      )}
    </div>
  );
}

export function PageTitle({ kicker, title, children, tone = "ivory" }: { kicker: string; title: ReactNode; children?: ReactNode; tone?: "ivory" | "red" | "choc" | "cream" }) {
  const bg = { ivory: "bg-ivory", red: "bg-red text-ivory", choc: "bg-choc text-ivory", cream: "bg-cream" }[tone];
  const k = tone === "red" || tone === "choc" ? "text-ivory/85" : "text-red";
  return (
    <section className={bg}>
      <div className="mx-auto max-w-6xl px-5 pb-12 pt-10 md:px-6 md:pb-16 md:pt-14">
        <p className={`t-kicker ${k}`}>{kicker}</p>
        <h1 className="t-h1 mt-3 max-w-3xl text-balance">{title}</h1>
        {children && <div className="t-lede mt-4 max-w-2xl opacity-90">{children}</div>}
      </div>
    </section>
  );
}
