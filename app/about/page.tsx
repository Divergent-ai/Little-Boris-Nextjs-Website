import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightIcon, CheckIcon } from "@/components/Icons";
import { Reveal } from "@/components/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Little Boris, the comedy streamer behind the hair, tea and beautifully organised chaos.",
};

const principles = [
  "Make the audience part of the joke, never the target.",
  "Keep the stream welcoming, quick and unpredictable.",
  "Build things viewers can enjoy even after the live ends.",
  "Always respect the sacred British tea interval.",
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero page-hero--about shell section-pad">
        <div>
          <p className="eyebrow">About the small man with the big hair</p>
          <h1>A familiar silhouette.<br /><span>A completely different story.</span></h1>
        </div>
        <div className="page-hero__stamp" aria-hidden="true">
          <span>100%</span>
          <small>UNOFFICIAL</small>
        </div>
      </section>

      <section className="shell about-story section-pad">
        <Reveal className="about-story__portrait">
          <div className="portrait-card">
            <div className="portrait-card__hair">〰〰〰</div>
            <div className="portrait-card__face">LB</div>
            <p>Professional streamer.<br />Amateur statesman.</p>
          </div>
        </Reveal>
        <Reveal className="about-story__copy" delay={100}>
          <p className="eyebrow">The origin story</p>
          <h2>It started with a resemblance and became a community.</h2>
          <p>Little Boris is a UK-based comedy streamer whose accidental resemblance to a certain former prime minister became the opening gag—not the whole act.</p>
          <p>The streams mix quick reactions, audience-led challenges, storytelling and delightfully low-stakes chaos. This website gives that world somewhere permanent to live.</p>
          <blockquote>“The goal is simple: make people feel like they&apos;ve walked into the funniest living room on the internet.”</blockquote>
        </Reveal>
      </section>

      <section className="about-values">
        <div className="shell section-pad">
          <div className="section-heading">
            <p className="eyebrow">The unofficial manifesto</p>
            <h2>Four rules. No whip required.</h2>
          </div>
          <div className="values-list">
            {principles.map((principle, index) => (
              <Reveal key={principle} delay={index * 70}>
                <div className="value-row">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <p>{principle}</p>
                  <CheckIcon />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="shell section-pad about-cta">
        <div>
          <p className="eyebrow">Enough biography</p>
          <h2>Let&apos;s do something silly.</h2>
        </div>
        <Link className="button button--dark" href="/playground">Open the playground <ArrowUpRightIcon /></Link>
      </section>
    </>
  );
}
