import { cn } from "@/lib/utils"

// Layout piece of the MaxMed theme (maxmed-v1/src/components/site/frame.tsx), without its side rails.

/** Centered 1080px column shared by the sections. */
export function Frame({ className, children }: { className?: string; children: React.ReactNode }) {
  return <div className={cn("mx-auto max-w-[1080px]", className)}>{children}</div>
}
