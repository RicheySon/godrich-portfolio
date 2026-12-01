"use client";

import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="mbar md:hidden">
      <a href="#top" className="flex items-center font-medium" style={{ border: 0, padding: 0 }}>
        <b className="mr-2.5 inline-grid h-9 w-9 place-items-center rounded-full bg-ink font-display text-[15px] font-medium text-bg">
          {site.monogram}
        </b>
        {site.name}
      </a>
      <button
        type="button"
        className="rounded-pill border-[1.5px] border-ink px-4 py-1.5 text-[13px] font-semibold"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((v) => !v)}
      >
        {open ? "Close" : "Menu"}
      </button>
      {open ? (
        <div
          id="mobile-menu"
          className="absolute left-0 right-0 top-[var(--topbar-h)] z-40 border-b border-line bg-bg px-6 py-5 shadow-float"
        >
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-1">
              {site.nav.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="block py-2 text-[17px] font-medium"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      ) : null}
    </div>
  );
}
