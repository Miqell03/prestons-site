import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 text-center">
      <h1 className="t-h1">We can&rsquo;t find that page.</h1>
      <p className="t-lede mt-4 text-muted">It may have moved. Let&rsquo;s get you back to the good stuff.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/shop" className="btn btn-red">
          Shop
        </Link>
        <Link href="/" className="btn btn-line">
          Home
        </Link>
      </div>
    </section>
  );
}
