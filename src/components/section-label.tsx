import type { ReactNode } from "react";

type SectionLabelProps = {
  children: ReactNode;
  id?: string;
  /** "p" for a page's top label: the h1 there is the sentence below it, which names what the page is about. */
  as?: "h2" | "p";
};

// The single serif moment in the system. Never larger than 13px.
export function SectionLabel({ children, id, as: Tag = "h2" }: SectionLabelProps) {
  return (
    <Tag id={id} className="font-serif text-caption text-ash">
      {children}
    </Tag>
  );
}
