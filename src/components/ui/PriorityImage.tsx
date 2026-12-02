import type { ImgHTMLAttributes } from "react";
import type { FetchPriority } from "@/lib/performance/priority-hints";
import { cn } from "@/lib/cn";

export interface PriorityImageProps
  extends Omit<ImgHTMLAttributes<HTMLImageElement>, "fetchPriority"> {
  priority?: FetchPriority;
}

/**
 * Komponen gambar dengan dukungan Priority Hints (fetchPriority).
 * Gunakan priority="high" untuk visual LCP di atas lipatan (hero),
 * dan priority="low" atau default untuk gambar di bawah lipatan.
 */
export function PriorityImage({
  priority = "auto",
  loading,
  decoding,
  className,
  alt,
  ...props
}: PriorityImageProps) {
  const resolvedLoading = loading ?? (priority === "high" ? "eager" : "lazy");
  const resolvedDecoding = decoding ?? (priority === "high" ? "sync" : "async");

  return (
    <img
      {...props}
      alt={alt}
      fetchPriority={priority}
      loading={resolvedLoading}
      decoding={resolvedDecoding}
      className={cn("block max-w-full", className)}
    />
  );
}
