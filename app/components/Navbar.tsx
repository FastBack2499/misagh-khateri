"use client";

import { useRef, useState } from "react";

const links = ["home", "services", "about", "portfolio", "contact"];
const menuBarClass = "block h-0.5 w-6 rounded-full bg-current transition-[translate,rotate,opacity] duration-200";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return (
    <header className="fixed inset-x-0 top-0 z-20">
      <nav
        aria-label="Main navigation"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
      >
        <div className="relative z-10 flex h-20 w-full items-center justify-between bg-primary/70 px-6 text-white backdrop-blur-lg md:px-14">
          <a href="#home" onClick={() => setOpen(false)} className="pt-2 font-signature text-xl">
            Misagh Khateri
          </a>

          <ul className="hidden md:flex">
            {links.map((link) => (
              <li key={link}>
                <a href={`#${link}`} className="px-3.5 py-2 font-medium text-gray-400 capitalize transition-colors duration-300 hover:text-gray-300">
                  {link}
                </a>
              </li>
            ))}
          </ul>

          <button
            type="button"
            ref={toggle}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => setOpen(!open)}
            className="group flex size-11 items-center justify-center rounded text-gray-400 transition-colors hover:text-white md:hidden"
          >
            <span aria-hidden="true" className="flex flex-col gap-1.5">
              <span className={`${menuBarClass} group-aria-expanded:translate-y-2 group-aria-expanded:rotate-45`} />
              <span className={`${menuBarClass} group-aria-expanded:opacity-0`} />
              <span className={`${menuBarClass} group-aria-expanded:-translate-y-2 group-aria-expanded:-rotate-45`} />
            </span>
          </button>
        </div>

        <ul
          id="mobile-navigation"
          inert={!open}
          data-lenis-prevent
          className={`mobile-navigation absolute top-20 right-0 flex h-[calc(100dvh-5rem)] w-45 max-w-full flex-col items-center justify-center-safe overflow-y-auto bg-black/70 px-4 py-2 backdrop-blur-lg md:hidden ${open ? "is-open" : ""}`}
        >
          {links.map((link) => (
            <li key={link} className="w-full border-b border-neutral-700 text-center last:border-0">
              <a
                href={`#${link}`}
                onClick={() => setOpen(false)}
                className="block py-4 text-3xl text-gray-400 capitalize transition-colors hover:text-white"
              >
                {link}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
