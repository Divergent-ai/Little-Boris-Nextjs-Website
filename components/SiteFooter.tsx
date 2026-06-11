import Link from "next/link";
import { siteConfig } from "@/lib/site";
import { ArrowUpRightIcon } from "@/components/Icons";
import { Logo } from "@/components/Logo";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell site-footer__grid">
        <div>
          <Logo />
          <p className="site-footer__summary">Comedy after the clock stops. Tea, chaos and a suspicious amount of hair.</p>
        </div>
        <div className="site-footer__column">
          <p className="eyebrow">Explore</p>
          <Link href="/about">About</Link>
          <Link href="/playground">Playground</Link>
          <Link href="/members">Members</Link>
          <Link href="/terms">Terms &amp; conditions</Link>
        </div>
        <div className="site-footer__column">
          <p className="eyebrow">Elsewhere</p>
          <a href={siteConfig.streamUrl} target="_blank" rel="noreferrer">Live channel <ArrowUpRightIcon /></a>
          <a href={siteConfig.instagramUrl} target="_blank" rel="noreferrer">Instagram <ArrowUpRightIcon /></a>
          <a href={`mailto:${siteConfig.contactEmail}`}>Email the team</a>
        </div>
      </div>
      <div className="shell site-footer__bottom">
        <p>© {new Date().getFullYear()} {siteConfig.legalName}. All rights reserved.</p>
        <p>Independent comedy persona. Not affiliated with Boris Johnson or any political party.</p>
      </div>
    </footer>
  );
}
