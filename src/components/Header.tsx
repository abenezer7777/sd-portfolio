"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Sun, Moon, ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/resume", label: "Resume" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const next = stored === "dark" || (!stored && prefersDark);
    setDarkMode(next);
    document.documentElement.classList.toggle("dark", next);
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  const handleThemeToggle = () => setDarkMode(!darkMode);
  const handleMenuToggle = () => setMobileOpen(!mobileOpen);
  const handleNavClick = () => setMobileOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 md:px-4">
      <nav
        className="mx-auto flex h-14 max-w-6xl items-center justify-between rounded-full border px-3 shadow-sm backdrop-blur-md md:px-4"
        style={{
          backgroundColor: "color-mix(in srgb, var(--card) 90%, transparent)",
        }}
      >
        <Link href="/" className="px-2 font-display text-lg font-bold tracking-tight">
          Abenezer<span className="text-accent">.</span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-full px-3 py-1.5 text-sm font-medium transition-colors hover:text-accent",
                isActive(link.href) && "bg-accent-soft text-accent"
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-1">
          <button
            onClick={handleThemeToggle}
            className="rounded-full p-2 transition-colors hover:text-accent"
            aria-label="Toggle theme"
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <Link
            href="/contact"
            className="btn-primary hidden !rounded-full !px-4 !py-2 md:inline-flex"
          >
            Let&apos;s Talk <ArrowUpRight size={16} />
          </Link>
          <button
            className="rounded-full p-2 md:hidden"
            onClick={handleMenuToggle}
            aria-label="Toggle menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          className="mx-auto mt-2 max-w-6xl rounded-2xl border p-3 md:hidden"
          style={{ backgroundColor: "var(--card)" }}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={cn(
                  "rounded-xl px-3 py-2.5 text-sm font-medium transition-colors hover:text-accent",
                  isActive(link.href) && "bg-accent-soft text-accent"
                )}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/contact"
              onClick={handleNavClick}
              className="btn-primary mt-1 justify-center !rounded-xl"
            >
              Let&apos;s Talk <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
