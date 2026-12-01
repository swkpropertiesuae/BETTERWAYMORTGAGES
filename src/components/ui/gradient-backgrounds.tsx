import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface GradientBackgroundProps {
  className?: string;
  children?: ReactNode;
}

export const Component = ({ className, children }: GradientBackgroundProps) => {
  return (
    <div className={cn("min-h-screen w-full relative", className)}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0"
        style={{
          background: "radial-gradient(125% 125% at 50% 10%, #fff 40%, #6366f1 100%)",
        }}
      />
      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
};
