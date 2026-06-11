"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navItems, siteConfig } from "@/lib/site";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  return (
    <header className="site-header">
      <div className="site-header__inner shell">
        <Logo />

        <button
          className="menu-button"
          type="button"
          aria-label={open ? "Close navigation" : "Open navigation"}
          aria-expanded={open}
          aria-controls="primary-navigation"
          onClick={() => setOpenPath(open ? null : pathname)}
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>

        <nav id="primary-navigation" className={`primary-nav ${open ? "primary-nav--open" : ""}`} aria-label="Primary navigation">
          <div className="primary-nav__links">
            {navItems.map((item) => {
              const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link key={item.href} href={item.href} className={active ? "is-active" : undefined} aria-current={active ? "page" : undefined}>
                  {item.label}
                </Link>
              );
            })}
          </div>
          <a className="button button--small button--dark" href={siteConfig.streamUrl} target="_blank" rel="noreferrer">
            Watch live <ArrowUpRightIcon />
          </a>
        </nav>
      </div>
    </header>
  );
}
