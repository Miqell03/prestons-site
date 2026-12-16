"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCart } from "@/lib/cart";
import { NAV, SITE } from "@/lib/site";
import { SHOP_MENU } from "./shopLinks";
import { CloseButton, Sheet } from "./Sheet";

const Icon = ({ d, size = 22 }: { d: string; size?: number }) => (
  <svg aria-hidden width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} />
  </svg>
);
const CART = "M3 4h2l2.4 11h11.2L21 7H6.2M9 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2zM18 20a1 1 0 1 0 0-2 1 1 0 0 0 0 2z";
const SEARCH = "M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM21 21l-4.3-4.3";

export function Header() {
  const { count, openCart } = useCart();
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [shop, setShop] = useState(false);
  const shopRef = useRef<HTMLLIElement>(null);

  useEffect(() => {
    setMenu(false);
    setShop(false);
  }, [path]);
  useEffect(() => {
    if (!shop) return;
    const onDown = (e: MouseEvent) => !shopRef.current?.contains(e.target as Node) && setShop(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setShop(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [shop]);

  const active = (href: string) => path === href || path.startsWith(href + "/");

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[70] focus:rounded-full focus:bg-choc focus:px-4 focus:py-2 focus:font-bold focus:text-ivory">
        Skip to content
      </a>
      <div className="bg-red px-4 py-2 text-center text-sm font-bold text-ivory">Handmade in Burlingame, California · Shipping Monday to Thursday</div>
      <header className="sticky top-0 z-50 border-b border-line bg-ivory/97 backdrop-blur">
        <div className="mx-auto flex h-[76px] max-w-6xl items-center justify-between gap-1.5 px-4 md:px-6">
          <Link href="/" className="flex shrink-0 items-center" aria-label="Preston's Candy & Ice Cream, home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-red.png" alt="" width={400} height={130} className="h-auto w-[86px] min-[360px]:w-[100px] min-[400px]:w-[120px] md:w-[150px]" />
          </Link>

          <nav aria-label="Main" className="hidden xl:block">
            <ul className="flex items-center gap-0.5 whitespace-nowrap font-bold">
              <li ref={shopRef} className="relative">
                <button
                  type="button"
                  aria-expanded={shop}
                  aria-controls="shop-menu"
                  onClick={() => setShop((s) => !s)}
                  className={`inline-flex min-h-12 items-center gap-1 rounded-full px-3 hover:bg-choc/5 ${active("/shop") ? "text-red" : ""}`}
                >
                  Shop
                  <Icon d="M6 9l6 6 6-6" size={18} />
                </button>
                {shop && (
                  <div id="shop-menu" className="absolute left-0 top-full z-50 mt-2 grid w-[640px] grid-cols-3 gap-6 rounded-3xl border border-line bg-ivory p-6 shadow-xl">
                    {SHOP_MENU.map((g) => (
                      <div key={g.title}>
                        <p className="t-kicker text-red">{g.title}</p>
                        <ul className="mt-2">
                          {g.links.map((l) => (
                            <li key={l.href}>
                              <Link href={l.href} className="block py-1.5 font-semibold hover:underline">
                                {l.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}
              </li>
              {NAV.slice(1).map((n) => (
                <li key={n.href}>
                  <Link href={n.href} aria-current={active(n.href) ? "page" : undefined} className={`inline-flex min-h-12 items-center rounded-full px-3 hover:bg-choc/5 ${active(n.href) ? "text-red" : ""}`}>
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex shrink-0 items-center gap-1 min-[400px]:gap-1.5">
            <Link href="/search" className="hidden h-12 w-12 place-items-center rounded-full hover:bg-choc/5 min-[400px]:grid" aria-label="Search">
              <Icon d={SEARCH} />
            </Link>
            <button type="button" onClick={openCart} className="btn btn-red !min-h-12 !gap-1.5 !px-3 min-[400px]:!px-3.5" aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`}>
              <Icon d={CART} />
              <span className="hidden sm:inline">Cart</span>
              <span className="grid min-w-7 place-items-center rounded-full bg-ivory px-1.5 text-sm tabular-nums text-red">{count}</span>
            </button>
            <button type="button" onClick={() => setMenu(true)} aria-haspopup="dialog" className="btn btn-line !min-h-12 !gap-1.5 !px-3 min-[400px]:!px-3.5 xl:!hidden">
              <Icon d="M4 7h16M4 12h16M4 17h16" />
              Menu
            </button>
          </div>
        </div>
      </header>

      <Sheet open={menu} onClose={() => setMenu(false)} labelledBy="menu-title" side="right">
        <div className="flex items-center justify-between border-b border-line px-5 py-3">
          <p id="menu-title" className="text-xl font-bold">Menu</p>
          <CloseButton onClick={() => setMenu(false)} label="Close menu" />
        </div>
        <nav aria-label="Site" className="min-h-0 flex-1 overflow-y-auto px-5 pb-6">
          <form action="/search" role="search" className="flex gap-2 border-b border-line py-4" onSubmit={() => setMenu(false)}>
            <label htmlFor="menu-q" className="sr-only">Search products</label>
            <input id="menu-q" name="q" type="search" placeholder="Search chocolates…" className="field min-w-0 flex-1" />
            <button type="submit" className="btn btn-dark !px-4">Search</button>
          </form>
          {SHOP_MENU.map((g) => (
            <div key={g.title} className="border-b border-line py-4">
              <p className="t-kicker text-red">{g.title}</p>
              <ul className="mt-1">
                {g.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="flex min-h-12 items-center text-lg font-semibold">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <ul className="py-3">
            {NAV.slice(2).map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="flex min-h-13 items-center text-xl font-bold">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-muted">
            {SITE.street}, {SITE.city} ·{" "}
            <a href={SITE.tel} className="font-bold text-choc underline">
              {SITE.phone}
            </a>
          </p>
        </nav>
      </Sheet>
    </>
  );
}
