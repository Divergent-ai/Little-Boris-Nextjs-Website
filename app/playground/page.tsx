import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRightIcon } from "@/components/Icons";
import { PlaygroundClient } from "@/components/PlaygroundClient";

export const metadata: Metadata = {
  title: "Playground",
  description: "Interactive on-stream games, challenges and audience tools from Little Boris.",
};

export default function PlaygroundPage() {
  return (
    <>
      <section className="page-hero page-hero--playground shell section-pad">
        <div>
          <p className="eyebrow">Broadcast utilities of questionable importance</p>
          <h1>The Little Boris<br /><span>Playground.</span></h1>
          <p>Built to be opened live on stream. No login, no instructions, just immediate nonsense.</p>
        </div>
        <div className="on-air-sign"><span /> ON AIR</div>
      </section>

      <section className="shell playground-section">
        <PlaygroundClient />
      </section>

      <section className="shell section-pad playground-note">
        <div>
          <p className="eyebrow">Audience participation advised</p>
          <h2>Got a better challenge?</h2>
        </div>
        <p>Send it during the next live. The best suggestions may become permanent additions to this highly advanced piece of internet infrastructure.</p>
        <Link className="text-link" href="/members">Members can shape the next update <ArrowUpRightIcon /></Link>
      </section>
    </>
  );
}
