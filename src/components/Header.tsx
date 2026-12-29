"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, Search, X, Youtube } from "lucide-react";
import { usePathname } from "next/navigation";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/trainings", label: "Courses" },
  { href: "/shorts", label: "Shorts" },
  { href: "/about", label: "About" },
];

function SearchBox() {
  return (
    <form action="/trainings" method="get" className="flex h-9 w-full items-center gap-2 rounded-lg border border-slate-700 bg-slate-800/80 px-3 text-slate-400 lg:w-36">
      <Search aria-hidden="true" className="h-4 w-4 shrink-0" />
      <input
        aria-label="Search courses"
        name="search"
        type="search"
        placeholder="Search"
        className="min-w-0 w-full bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-400"
      />
    </form>
  );
}

const Header: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-slate-800 bg-[#101827]/95 text-slate-200 shadow-lg shadow-black/10 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-5 px-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5" aria-label="CSE Guru home">
          <span className="inline-flex rounded-md bg-white p-1 shadow-md ring-1 ring-white/80">
            <Image
              src="/CSEGuruLogo.png"
              alt="CSE Guru"
              width={1570}
              height={1001}
              priority
              className="h-11 w-auto object-contain"
            />
          </span>
        </Link>

        <nav aria-label="Main navigation" className="hidden items-center gap-5 lg:flex">
          {navLinks.map(({ href, label }) => {
            const isActive = pathname === href || (href === "/trainings" && pathname.startsWith("/trainings"));
            const className = `relative rounded-md px-2 py-1.5 text-sm transition after:absolute after:bottom-1 after:left-2 after:right-2 after:h-px after:origin-left after:scale-x-0 after:bg-amber-400 after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
              isActive ? "bg-slate-800 text-white after:scale-x-100" : "text-slate-300 hover:text-white"
            }`;

            return (
              <Link key={label} href={href} className={className} aria-current={isActive ? "page" : undefined}>
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <SearchBox />
          <a
            href="https://www.youtube.com/@cseguru"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-9 items-center gap-2 rounded-lg bg-amber-400 px-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300"
          >
            <Youtube aria-hidden="true" className="h-4 w-4" />
            Subscribe on YouTube
          </a>
        </div>

        <button
          type="button"
          className="rounded-md p-2 text-slate-200 transition hover:bg-slate-800 lg:hidden"
          onClick={() => setMobileMenuOpen((open) => !open)}
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav aria-label="Mobile navigation" className="space-y-3 border-t border-slate-800 bg-[#101827] px-4 py-4 lg:hidden">
          <div className="grid gap-1">
            {navLinks.map(({ href, label }) => {
              const isActive = pathname === href || (href === "/trainings" && pathname.startsWith("/trainings"));
              const className = `relative block rounded-md px-3 py-2 text-base transition after:absolute after:bottom-1 after:left-3 after:right-3 after:h-px after:origin-left after:scale-x-0 after:bg-amber-400 after:transition-transform after:duration-300 after:content-[''] hover:after:scale-x-100 focus-visible:after:scale-x-100 ${
                isActive ? "bg-slate-800 text-white after:scale-x-100" : "text-slate-200 hover:bg-slate-800"
              }`;

              return (
                <Link
                  key={label}
                  href={href}
                  className={className}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {label}
                </Link>
              );
            })}
          </div>
          <SearchBox />
          <a
            href="https://www.youtube.com/@cseguru"
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-lg bg-amber-400 text-sm font-bold text-slate-950"
          >
            <Youtube aria-hidden="true" className="h-4 w-4" />
            Subscribe on YouTube
          </a>
        </nav>
      )}
    </header>
  );
};

export default Header;
