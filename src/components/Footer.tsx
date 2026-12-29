import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";

const footerGroups = [
  {
    title: "Courses",
    links: [
      { label: "All Courses", href: "/trainings" },
      { label: "Computer Science", href: "/trainings?category=core" },
    ],
  },
  {
    title: "Resources",
    links: [{ label: "Training Playlists", href: "/trainings" }, { label: "Contact", href: "/contact" }],
  },
  {
    title: "Company",
    links: [{ label: "About CSE Guru", href: "/about" }, { label: "Get in Touch", href: "/contact" }],
  },
];

const Footer: React.FC = () => (
  <footer className="border-t border-slate-800 bg-[#101827] text-slate-300">
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-8 sm:grid-cols-2 lg:grid-cols-[1.4fr_repeat(3,1fr)]">
      <div>
        <Link href="/" className="inline-flex items-center gap-2.5" aria-label="CSE Guru home">
          <span className="inline-flex rounded-md bg-white p-1 shadow-md ring-1 ring-white/80">
            <Image
              src="/CSEGuruLogo.png"
              alt="CSE Guru"
              width={1570}
              height={1001}
              className="h-11 w-auto object-contain"
            />
          </span>
        </Link>
        <div className="mt-4 flex gap-2">
          <a href="https://www.facebook.com/cseguru.official" aria-label="Facebook" target="_blank" rel="noreferrer" className="rounded-md bg-slate-800 p-2 text-slate-300 transition hover:text-amber-300">
            <Facebook className="h-4 w-4" />
          </a>
          <a href="https://www.instagram.com/cseguru_official/" aria-label="Instagram" target="_blank" rel="noreferrer" className="rounded-md bg-slate-800 p-2 text-slate-300 transition hover:text-amber-300">
            <Instagram className="h-4 w-4" />
          </a>
          <a href="https://www.youtube.com/@cseguru" aria-label="YouTube" target="_blank" rel="noreferrer" className="rounded-md bg-slate-800 p-2 text-slate-300 transition hover:text-amber-300">
            <Youtube className="h-4 w-4" />
          </a>
        </div>
      </div>

      {footerGroups.map(({ title, links }) => (
        <div key={title}>
          <h2 className="mb-3 text-[13px] font-bold text-white">{title}</h2>
          <ul className="space-y-2">
            {links.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="relative inline-flex min-h-8 items-center rounded-md py-1 text-[13px] text-slate-400 transition-colors after:absolute after:bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-amber-400 after:transition-transform after:duration-300 after:content-[''] hover:text-amber-300 hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-400 focus-visible:after:scale-x-100 active:text-amber-200 active:after:scale-x-100"
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <div className="border-t border-slate-800/80 py-4 text-center text-[11px] text-slate-500">
      &copy; {new Date().getFullYear()} CSE Guru. All rights reserved.
    </div>
  </footer>
);

export default Footer;
