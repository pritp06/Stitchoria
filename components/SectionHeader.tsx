/**
 * @file components/SectionHeader.tsx
 * @description A helper component that renders consistent headings for sections,
 * including a top eyebrow label, main section title, and optional description copy.
 *
 * @param {SectionHeaderProps} props - The eyebrow text, section title, description copy, and text alignment.
 * @returns {JSX.Element} The section header layout.
 */

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
};

export function SectionHeader({ eyebrow, title, copy, align = "left" }: SectionHeaderProps) {
  return (
    <div className={`section-header section-header--${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {copy ? <p className="section-copy">{copy}</p> : null}
    </div>
  );
}
