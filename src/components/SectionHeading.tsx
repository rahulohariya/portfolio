type Props = { children: React.ReactNode; as?: "h1" | "h2" };

export function SectionHeading({ children, as: Tag = "h2" }: Props) {
  return (
    <div className="section-heading">
      <span className="line" />
      <Tag>{children}</Tag>
      <span className="line" />
    </div>
  );
}
