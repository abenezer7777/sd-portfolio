import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100vh-8rem)] items-center justify-center">
      <div className="text-center">
        <h1 className="font-display text-6xl font-bold text-accent">404</h1>
        <p className="mt-4 text-lg text-muted">Page not found</p>
        <Link href="/" className="btn-primary mt-6">
          Back to Home
        </Link>
      </div>
    </section>
  );
}
