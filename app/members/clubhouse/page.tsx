import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CrownIcon, SparkIcon } from "@/components/Icons";
import { MemberPoll } from "@/components/MemberPoll";
import { logoutAction } from "@/app/members/actions";
import { isMember } from "@/lib/auth";

export const metadata: Metadata = {
  title: "The Clubhouse",
  robots: { index: false, follow: false },
};

const memberDrops = [
  {
    tag: "Private note",
    date: "This week",
    title: "The hair survived another broadcast",
    copy: "A short post-stream debrief, including the challenge that nearly caused a constitutional crisis in the kitchen.",
  },
  {
    tag: "Member vote",
    date: "Open now",
    title: "Choose the next live challenge",
    copy: "Weather report in biscuit metaphors, kettle motivation speech, or supermarket wildlife documentary?",
  },
  {
    tag: "Download",
    date: "New",
    title: "Emergency tea break card",
    copy: "A printable broadcast intermission card for moments when the kettle outranks the audience.",
  },
];

export default async function ClubhousePage() {
  if (!(await isMember())) redirect("/members");

  return (
    <>
      <section className="clubhouse-hero">
        <div className="shell section-pad clubhouse-hero__inner">
          <div>
            <p className="eyebrow">Access granted</p>
            <h1>Welcome to<br /><span>the Clubhouse.</span></h1>
            <p>You&apos;re through the velvet rope. Please keep all state secrets beside the biscuit tin.</p>
          </div>
          <div className="clubhouse-seal" aria-hidden="true"><CrownIcon /><span>MEMBER</span><small>IN GOOD STANDING</small></div>
        </div>
      </section>

      <section className="shell section-pad clubhouse-content">
        <div className="clubhouse-toolbar">
          <div>
            <p className="eyebrow">Latest from Little Boris</p>
            <h2>The private noticeboard</h2>
          </div>
          <form action={logoutAction}><button className="button button--outline button--small" type="submit">Sign out</button></form>
        </div>
        <div className="member-drops">
          {memberDrops.map((drop, index) => (
            <article className="member-drop" key={drop.title}>
              <div className="member-drop__meta"><span>{drop.tag}</span><time>{drop.date}</time></div>
              <span className="member-drop__number">0{index + 1}</span>
              <SparkIcon />
              <h3>{drop.title}</h3>
              <p>{drop.copy}</p>
              {index === 1 && <a className="text-link" href="#member-vote">Go to the vote</a>}
              {index === 2 && <a className="text-link" href="/members/clubhouse/download">Download the card</a>}
            </article>
          ))}
        </div>
      </section>

      <section id="member-vote" className="shell clubhouse-poll">
        <div>
          <p className="eyebrow">Member vote</p>
          <h2>What should happen next?</h2>
          <p>Cast your vote. This self-contained build stores the selection privately in your browser, so it works without an external database.</p>
        </div>
        <MemberPoll />
      </section>
    </>
  );
}
