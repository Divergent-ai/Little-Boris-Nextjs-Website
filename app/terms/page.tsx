import type { Metadata } from "next";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for the Little Boris website and members' area.",
};

const sections = [
  {
    title: "1. About these terms",
    content: (
      <p>These terms govern your use of this website, its interactive features and the Little Boris members&apos; area. By using the site, you agree to these terms. The site is operated in the United Kingdom by {siteConfig.legalName}.</p>
    ),
  },
  {
    title: "2. Comedy and independence disclaimer",
    content: (
      <p>Little Boris is an independent comedy persona. The website is not affiliated with, endorsed by or operated by Boris Johnson, the UK Government, any political party or any public body. Content is entertainment and should not be treated as political, legal, financial or professional advice.</p>
    ),
  },
  {
    title: "3. Acceptable use",
    content: (
      <><p>You must not misuse the site, attempt to bypass security, introduce malicious code, scrape protected content, impersonate another person, or use interactive features to harass, threaten or discriminate against anyone.</p><p>We may restrict access where reasonably necessary to protect the creator, the community, other users or the service.</p></>
    ),
  },
  {
    title: "4. Members' access",
    content: (
      <><p>Member access codes and sessions are personal and must not be shared publicly. Member content may change, pause or be removed as the creator&apos;s schedule develops.</p><p>Where paid memberships are later introduced, pricing, billing frequency, cancellation rights and any cooling-off information must be shown clearly before purchase. Those checkout-specific terms will form part of this agreement.</p></>
    ),
  },
  {
    title: "5. Intellectual property",
    content: (
      <p>Unless stated otherwise, the site design, Little Boris name and logo, original illustrations, written content, videos, downloadable materials and members&apos; content belong to {siteConfig.legalName} or its licensors. You may enjoy and share links to the content, but may not reproduce, sell or commercially exploit it without written permission.</p>
    ),
  },
  {
    title: "6. User submissions",
    content: (
      <p>If you send a challenge, comment, clip, image or other submission, you confirm that you have the right to do so. You grant us a non-exclusive, worldwide, royalty-free permission to display, edit and use that submission in Little Boris content, with credit where appropriate and practical.</p>
    ),
  },
  {
    title: "7. Availability and liability",
    content: (
      <><p>We aim to keep the site useful and available but cannot promise uninterrupted or error-free access. To the fullest extent permitted by law, we are not liable for indirect or unforeseeable loss arising from use of the site.</p><p>Nothing in these terms excludes liability that cannot lawfully be excluded, including liability for death or personal injury caused by negligence, fraud, or your statutory rights as a consumer.</p></>
    ),
  },
  {
    title: "8. Privacy and cookies",
    content: (
      <p>The members&apos; area uses a strictly necessary, HTTP-only session cookie to remember authenticated access. No advertising or analytics cookies are included in this starter build. A separate privacy notice should be added before collecting personal data, email subscriptions, analytics or payments.</p>
    ),
  },
  {
    title: "9. Governing law",
    content: (
      <p>These terms are governed by the laws of England and Wales. If you are a consumer elsewhere in the UK, you retain any mandatory rights and may generally bring proceedings in the courts where you live.</p>
    ),
  },
  {
    title: "10. Contact",
    content: (
      <p>Questions about these terms can be sent to <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>. Last updated: 11 June 2026.</p>
    ),
  },
];

export default function TermsPage() {
  return (
    <section className="shell legal-layout section-pad">
      <aside className="legal-layout__intro">
        <p className="eyebrow">The serious bit</p>
        <h1>Terms &amp;<br /><span>conditions.</span></h1>
        <p>Plain-English rules for a website that is otherwise deliberately unserious.</p>
      </aside>
      <div className="legal-layout__content">
        {sections.map((section) => (
          <section key={section.title}>
            <h2>{section.title}</h2>
            {section.content}
          </section>
        ))}
      </div>
    </section>
  );
}
