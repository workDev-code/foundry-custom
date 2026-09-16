import type { ComponentPropsWithoutRef, ElementType, ReactNode } from "react";

type ContainerWidth = "prose" | "default" | "wide";

const widths: Record<ContainerWidth, string> = {
  prose: "max-w-3xl",
  default: "max-w-6xl",
  wide: "max-w-7xl",
};

type ContainerProps = ComponentPropsWithoutRef<"div"> & {
  width?: ContainerWidth;
  as?: ElementType;
  children?: ReactNode;
};

/** The single horizontal rhythm: one gutter scale for every section in Foundry. */
export function Container({
  width = "default",
  as,
  className = "",
  children,
  ...props
}: ContainerProps) {
  const Tag = as ?? "div";
  return (
    <Tag
      className={["mx-auto w-full px-5 sm:px-8 lg:px-10", widths[width], className]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </Tag>
  );
}
