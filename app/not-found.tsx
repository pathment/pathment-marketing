import Link from "next/link";
import { Footer } from "../components/landing/Footer";
import { Navbar } from "../components/landing/Navbar";

/** Replaces the framework's own 404, which ignores our fonts and colours. */
export default function NotFound() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="grid min-h-[60vh] place-items-center px-6 py-24 text-center">
        <div>
          <h1 className="text-section text-ink">Page not found</h1>
          <p className="mt-4 text-lead text-muted">The link may be old, or the page may have moved.</p>
          <Link href="/" className="yc-btn-primary mt-7">
            Back to the homepage
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}
