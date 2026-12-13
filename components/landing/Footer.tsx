import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "./Brand";
import { ANDROID_APP_URL, APP_LOGIN_URL, APP_REGISTER_URL } from "../../lib/links";
import { TrackedLink } from "./TrackedLink";

const columns = [
  {
    heading: "Product",
    links: [
      { href: "/#workspaces", label: "Role workspaces" },
      { href: "/changelog", label: "Changelog" },
      { href: "/#how-it-works", label: "How it works" },
      { href: "/#mobile", label: "Android app" },
      { href: "/demo", label: "Interactive demo" },
      { href: "/docs", label: "Developer docs" },
    ],
  },
  {
    heading: "Solutions",
    links: [
      { href: "/#audiences", label: "Fellowships & bootcamps" },
      { href: "/#audiences", label: "Company trainee programs" },
      { href: "/#audiences", label: "Universities" },
      { href: "/#audiences", label: "Communities & nonprofits" },
    ],
  },
  {
    heading: "Get started",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: APP_REGISTER_URL, label: "Create an organization" },
      { href: APP_LOGIN_URL, label: "Sign in" },
      { href: "/contact", label: "Talk to the team" },
    ],
  },
  {
    heading: "Trust",
    links: [
      { href: "/privacy", label: "Privacy policy" },
      { href: "/account-deletion", label: "Delete an account" },
      { href: "/contact", label: "Security questions" },
    ],
  },
] as const;

export function Footer() {
  return (
    <footer className="bg-[#0a0a0a] text-white">
      <div className="shell py-12 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,2fr)] lg:gap-14">
          <div>
            <Brand inverse />
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/55">
              Mentorship and learning program operations, from the application
              form to the evidence behind the certificate.
            </p>
            <a
              href={ANDROID_APP_URL}
              target="_blank"
              rel="noreferrer"
              className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 hover:text-white"
            >
              Get it on Google Play
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {columns.map((column) => (
              <nav key={column.heading} aria-label={column.heading}>
                <h2 className="mb-3 text-[12px] font-semibold uppercase tracking-[0.12em] text-white/40">
                  {column.heading}
                </h2>
                <ul className="space-y-2">
                  {column.links.map((link) => {
                    const external = link.href.startsWith("http");
                    return (
                      <li key={`${column.heading}-${link.label}`}>
                        {external ? (
                          <TrackedLink
                            href={link.href}
                            eventName={
                              link.href === APP_LOGIN_URL
                                ? "login_clicked"
                                : "organization_signup_clicked"
                            }
                            eventProperties={{ source: "footer" }}
                            className="text-sm text-white/65 transition-colors hover:text-white"
                          >
                            {link.label}
                          </TrackedLink>
                        ) : (
                          <Link
                            href={link.href}
                            className="text-sm text-white/65 transition-colors hover:text-white"
                          >
                            {link.label}
                          </Link>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-5 text-xs text-white/40 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Pathment. All rights reserved.</p>
          <p>Mentorship programs, on one record.</p>
        </div>
      </div>
    </footer>
  );
}
