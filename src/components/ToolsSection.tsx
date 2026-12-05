import Image from "next/image";
import { tools } from "@/data/tools";
import { SectionHeading } from "./SectionHeading";

export function ToolsSection() {
  return (
    <section className="tools-section pad-x">
      <SectionHeading>Tools</SectionHeading>
      <div className="tools-grid">
        {tools.map((t) => (
          <div className="tool-card" key={t.name}>
            {t.img ? (
              <span className="tool-icon-circle">
                <Image src={`/${t.img}`} alt={t.name} width={52} height={52} />
              </span>
            ) : (
              <span className="tool-icon-circle" dangerouslySetInnerHTML={{ __html: t.icon ?? "" }} />
            )}
            <span className="tool-name">{t.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
