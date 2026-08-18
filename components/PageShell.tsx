import type { ElementType, ReactNode } from "react";

export function PageShell({
  as: Tag = "div",
  className,
  children,
}: {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Tag
      className={`mx-auto max-w-page px-5 sm:px-8${className ? ` ${className}` : ""}`}
    >
      {children}
    </Tag>
  );
}
