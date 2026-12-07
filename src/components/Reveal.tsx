"use client";

import { useInView } from "@/lib/hooks";
import type { CSSProperties, ElementType, ReactNode } from "react";

type Props = {
  as?: ElementType;
  className?: string;
  style?: CSSProperties;
  delay?: number;
  children: ReactNode;
  id?: string;
};

/** Fades and lifts its children into view on scroll. */
export default function Reveal({ as: Tag = "div", className = "", style, delay = 0, children, id }: Props) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      id={id}
      className={`reveal ${inView ? "in" : ""} ${className}`.trim()}
      style={{ transitionDelay: delay ? `${delay}ms` : undefined, ...style }}
    >
      {children}
    </Tag>
  );
}
