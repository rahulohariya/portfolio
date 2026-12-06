import Image from "next/image";

type Kind = "desktop" | "tablet" | "mobile";

const SIZES: Record<Kind, string> = {
  desktop: "(max-width: 860px) 100vw, 620px",
  tablet: "(max-width: 860px) 46vw, 270px",
  mobile: "(max-width: 860px) 36vw, 190px",
};

/** A screenshot of a live project, framed like a browser window / tablet / phone. */
export function DeviceFrame({ kind, src, alt }: { kind: Kind; src: string; alt: string }) {
  return (
    <div className={`device device--${kind}`}>
      {kind === "desktop" && (
        <div className="device-chrome" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      )}
      <div className="device-screen">
        <Image src={src} alt={alt} fill sizes={SIZES[kind]} />
      </div>
    </div>
  );
}
