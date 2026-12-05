import { AboutBlock } from "@/components/AboutBlock";
import { SectionHeading } from "@/components/SectionHeading";
import { TalkSection } from "@/components/TalkSection";
import { ToolsSection } from "@/components/ToolsSection";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "About — Rahul Ohariya",
  description:
    "About Rahul Ohariya — web developer & designer building fast, conversion-focused websites in Figma, Webflow, and WordPress.",
  ogDescription: "Web developer & designer, IIM Ranchi grad, 25+ projects shipped.",
  path: "/about",
  type: "profile",
});

export default function About() {
  return (
    <>
      <section className="page-header pad-x">
        <SectionHeading as="h1">About</SectionHeading>
        <p className="lede">
          Web developer &amp; designer with 25+ shipped projects in Figma, Webflow, and WordPress. I build fast,
          conversion-focused websites — from strategy through launch — backed by solid client relations and dependable
          project management.
        </p>
      </section>

      <AboutBlock variant="about" />
      <ToolsSection />
      <TalkSection tight />
    </>
  );
}
