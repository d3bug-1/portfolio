import type { ElementType, ReactNode } from "react";
import clsx from "clsx";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

export function Container({ children, className, as: Component = "div" }: ContainerProps) {
  return <Component className={clsx("site-container", className)}>{children}</Component>;
}
