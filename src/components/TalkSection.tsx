import { CONTACT_FORM_URL, EMAIL } from "@/lib/site";
import { socialLinks } from "@/data/profile";
import { MagneticLink } from "./MagneticLink";
import { SectionHeading } from "./SectionHeading";

export function TalkSection({ tight = false }: { tight?: boolean }) {
  return (
    <section className={`talk-section${tight ? " talk-section--tight" : ""} pad-x`}>
      <SectionHeading>Let&apos;s talk</SectionHeading>

      <div className="talk-contact">
        <MagneticLink className="talk-email magnetic" href={`mailto:${EMAIL}`}>
          {EMAIL}
        </MagneticLink>
        <div className="talk-links">
          {socialLinks.map((l) => (
            <a
              key={l.label}
              className="link-circle"
              href={l.href}
              aria-label={l.label}
              {...(l.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              dangerouslySetInnerHTML={{ __html: l.icon }}
            />
          ))}
        </div>
      </div>

      <div className="talk-cta-wrap">
        <MagneticLink
          className="talk-cta magnetic"
          href={CONTACT_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
        >
          Open contact form ↗
        </MagneticLink>
        <p className="talk-note">Name, email, phone &amp; message — takes 30 seconds.</p>
      </div>
    </section>
  );
}
