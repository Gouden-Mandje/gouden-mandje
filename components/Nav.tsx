"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaTiktok, FaInstagram, FaYoutube } from "react-icons/fa6";
import { BasketMark } from "./Icons";

/**
 * De links wijzen bewust naar "/#hoe" en niet naar "#hoe".
 *
 * Een anker zonder slash zoekt op de HUIDIGE pagina. Sta je op een hondpagina,
 * dan bestaat "#hoe" daar niet en gebeurt er niets. Met de slash ervoor ga je
 * eerst naar de homepage en dan naar het juiste blok.
 */
const LINKS: [string, string][] = [
  ["Honden", "/honden/"],
  ["Hoe het werkt", "/#hoe"],
  ["Waarom wij", "/#waarom"],
  ["Voor stichtingen", "/voor-stichtingen/"],
];

/**
 * Onze socials, naast het logo in de header. Logo's in één kleur (de inkt),
 * zodat ze rustig blijven. Dezelfde kanalen als op de hondpagina. Komt er ooit
 * een kanaal bij of gaat er een weg, dan is dit de plek.
 */
const SOCIALS = [
  { label: "TikTok", url: "https://www.tiktok.com/@gouden.mandje", Icoon: FaTiktok },
  { label: "Instagram", url: "https://www.instagram.com/goudenmandje.nl/", Icoon: FaInstagram },
  { label: "YouTube", url: "https://www.youtube.com/@gouden.mandje", Icoon: FaYoutube },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-cream shadow-[0_1px_0_0_#E7DDCD]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-[68px] max-w-7xl items-center justify-between px-5 sm:h-[76px] sm:px-6 lg:px-10">
        {/* Logo plus de social-iconen ernaast (desktop). Samen in één groep,
            zodat ze links bij elkaar blijven staan. */}
        <div className="flex items-center gap-3 sm:gap-4">
          <Link href="/" className="group flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-ink transition-transform duration-300 group-hover:scale-105">
              <BasketMark />
            </span>
            <span className="text-lg font-semibold tracking-tight [font-family:var(--font-display)]">
              Gouden Mandje
            </span>
          </Link>

          <div className="hidden items-center md:flex">
            <span className="mr-2 h-5 w-px bg-sand" aria-hidden="true" />
            {SOCIALS.map(({ label, url, Icoon }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full text-ink transition-colors hover:bg-ink hover:text-white"
              >
                <Icoon className="text-[17px]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="hidden items-center gap-9 text-[15px] font-medium text-[#6B5847] md:flex">
          {LINKS.map(([label, href]) => (
            <Link key={href} href={href} className="transition-colors hover:text-ink">
              {label}
            </Link>
          ))}
          <Link
            href="/honden/"
            className="rounded-full bg-ink px-6 py-2.5 text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2C2016] hover:shadow-lg"
          >
            Bekijk honden
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-11 w-11 items-center justify-center rounded-full transition-colors hover:bg-beige md:hidden"
          aria-label={open ? "Menu sluiten" : "Menu openen"}
          aria-expanded={open}
        >
          <div className="space-y-1.5">
            <span
              className={`block h-0.5 w-5 rounded bg-ink transition-transform duration-300 ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded bg-ink transition-opacity duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded bg-ink transition-transform duration-300 ${
                open ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobiel menu */}
      <div
        className={`overflow-hidden bg-cream/95 backdrop-blur-xl transition-all duration-500 md:hidden ${
          open ? "max-h-[28rem] border-b border-sand" : "max-h-0"
        }`}
      >
        <div className="flex flex-col gap-1 px-6 py-4 text-[15px] font-medium text-[#6B5847]">
          {LINKS.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="rounded-2xl px-4 py-3 transition-colors hover:bg-beige hover:text-ink"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/honden/"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full bg-ink px-6 py-3 text-center text-white"
          >
            Bekijk honden
          </Link>

          {/* Socials onderin het mobiele menu, zodat de bovenbalk op de
              telefoon rustig blijft (alleen logo en menuknop). */}
          <div className="mt-3 flex items-center gap-2 border-t border-sand px-2 pt-4">
            {SOCIALS.map(({ label, url, Icoon }) => (
              <a
                key={label}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-11 w-11 items-center justify-center rounded-full text-ink transition-colors hover:bg-beige"
              >
                <Icoon className="text-[19px]" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
