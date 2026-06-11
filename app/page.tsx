import Link from "next/link";
import { ArrowUpRightIcon, CrownIcon, PlayIcon, SparkIcon } from "@/components/Icons";
import { MascotStage } from "@/components/MascotStage";
import { Reveal } from "@/components/Reveal";
import { siteConfig } from "@/lib/site";

const highlights = [
  {
    number: "01",
    title: "After-stream refuge",
    copy: "The live may be over, but the jokes, clips and community nonsense carry on here.",
  },
  {
    number: "02",
    title: "Built for the broadcast",
    copy: "Open the playground on stream for instant challenges, crowd reactions and hair-based analytics.",
  },
  {
    number: "03",
    title: "Members get the keys",
    copy: "Private drops, behind-the-scenes notes, voting power and the Clubhouse noticeboard.",
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero shell section-pad">
        <div className="hero__copy">
          <div className="status-pill"><span className="status-pill__dot" /> Off-air, still causing trouble</div>
          <h1>Small name.<br /><em>Big</em> personality.</h1>
          <p className="hero__lede">The official home of Little Boris: UK streamer, professional rambler and part-time national treasure.</p>
          <div className="hero__actions">
            <a className="button button--dark" href={siteConfig.streamUrl} target="_blank" rel="noreferrer">
              <PlayIcon /> Watch the channel
            </a>
            <Link className="button button--outline" href="/playground">Open the playground <ArrowUpRightIcon /></Link>
          </div>
          <div className="hero__proof">
            <span><CrownIcon /> British-made chaos</span>
            <span><SparkIcon /> New bits every week</span>
          </div>
        </div>
        <MascotStage />
      </section>

      <section className="ticker-band" aria-label="Little Boris highlights">
        <div className="ticker-band__track">
          <span>TEA FIRST</span><i>✦</i><span>QUESTIONS LATER</span><i>✦</i><span>HAIR NEVER SETTLED</span><i>✦</i>
          <span>TEA FIRST</span><i>✦</i><span>QUESTIONS LATER</span><i>✦</i><span>HAIR NEVER SETTLED</span><i>✦</i>
        </div>
      </section>

      <section className="shell section-pad intro-grid">
        <Reveal className="intro-grid__heading">
          <p className="eyebrow">The internet&apos;s smallest statesman*</p>
          <h2>When the live ends, the <span>clubhouse</span> opens.</h2>
          <p className="fine-print">*Entirely unofficial. Considerably more interested in snacks than politics.</p>
        </Reveal>
        <Reveal className="intro-grid__copy" delay={100}>
          <p>Little Boris is a comedy-first creator building a proper home for viewers—not just another link page. Watch, play along, catch up and become part of the running joke.</p>
          <Link className="text-link" href="/about">Meet the man beneath the hair <ArrowUpRightIcon /></Link>
        </Reveal>
      </section>

      <section className="shell cards-section">
        {highlights.map((item, index) => (
          <Reveal key={item.number} delay={index * 90}>
            <article className="feature-card">
              <div className="feature-card__top"><span>{item.number}</span><SparkIcon /></div>
              <h3>{item.title}</h3>
              <p>{item.copy}</p>
            </article>
          </Reveal>
        ))}
      </section>

      <section className="shell section-pad split-banner">
        <div className="split-banner__art" aria-hidden="true">
          <span className="split-banner__sun" />
          <span className="split-banner__head split-banner__head--big">B</span>
          <span className="split-banner__head split-banner__head--small">b</span>
          <span className="split-banner__caption">BIG IDEAS / LITTLE BORIS</span>
        </div>
        <div className="split-banner__copy">
          <span className="pill pill--light">Bring it onto the stream</span>
          <h2>Need a bit? Press a button.</h2>
          <p>The Playground gives Little Boris instant prompts, a scientific Boris-o-meter and a remarkably official applause desk.</p>
          <Link className="button button--cream" href="/playground">Enter the playground <ArrowUpRightIcon /></Link>
        </div>
      </section>

      <section className="shell section-pad join-panel">
        <div>
          <p className="eyebrow">Members&apos; entrance</p>
          <h2>More tea. More chaos.<br />Fewer velvet ropes.</h2>
        </div>
        <div>
          <p>Unlock the private Clubhouse for exclusive posts, member votes, downloadable bits and first dibs on what happens next.</p>
          <Link className="button button--dark" href="/members">Visit members <ArrowUpRightIcon /></Link>
        </div>
      </section>
    </>
  );
}
