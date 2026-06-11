import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { CrownIcon, LockIcon, SparkIcon } from "@/components/Icons";
import { MemberLoginForm } from "@/components/MemberLoginForm";
import { isMember } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Members",
  description: "Enter the private Little Boris members' Clubhouse.",
  robots: { index: false, follow: false },
};

export default async function MembersPage() {
  if (await isMember()) redirect("/members/clubhouse");

  return (
    <section className="members-entry shell section-pad">
      <div className="members-entry__intro">
        <div className="members-entry__badge"><CrownIcon /></div>
        <p className="eyebrow">Private entrance</p>
        <h1>The Clubhouse is<br /><span>behind this door.</span></h1>
        <p>Members get the outtakes, votes, private posts and occasional evidence that the hair has a mind of its own.</p>
        <ul className="benefit-list">
          <li><SparkIcon /> Exclusive behind-the-scenes drops</li>
          <li><SparkIcon /> Vote on future streams and challenges</li>
          <li><SparkIcon /> Member-only downloads and running jokes</li>
        </ul>
      </div>
      <div className="members-entry__panel">
        <div className="members-entry__lock"><LockIcon /></div>
        <h2>Present your credentials</h2>
        <p>The velvet rope is digital. The doorman is surprisingly polite.</p>
        <MemberLoginForm />
        <small>Demo code in local development: <code>tea-and-chaos</code>. Change it before launch.</small>
      </div>
    </section>
  );
}
