import type { ElementType, ReactNode, CSSProperties } from "react";

type Props = {
  as?: ElementType;
  lines: readonly ReactNode[];
  className?: string;
  delay?: number;
  id?: string;
};

/** A heading that rises line by line out of a mask. Text is always in the DOM. */
export function Lines({ as: Tag = "h2", lines, className, delay = 0, id }: Props) {
  return (
    <Tag id={id} className={className} data-reveal="lines" style={{ "--delay": `${delay}ms` } as CSSProperties}>
      {lines.map((line, i) => (
        <span key={i} className="line-mask">
          <span style={{ "--i": i } as CSSProperties}>{line}</span>
        </span>
      ))}
    </Tag>
  );
}
