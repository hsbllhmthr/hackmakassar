import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

interface SectionEyebrowProps extends ComponentPropsWithoutRef<"p"> {
  tone?: "light" | "on-blue";
}

export function SectionEyebrow({
  tone = "light",
  className,
  children,
  ...props
}: SectionEyebrowProps) {
  return (
    <p
      className={cn(
        "flex items-center gap-3 text-[13px] font-medium leading-normal",
        tone === "on-blue" ? "text-white" : "text-black",
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-px w-8 shrink-0",
          tone === "on-blue" ? "bg-white/75" : "bg-ink-charcoal/55",
        )}
      />
      <span>{children}</span>
    </p>
  );
}
