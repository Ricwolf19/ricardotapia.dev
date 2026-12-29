import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

/**
 * The page column. One width and one gutter for every page, so the content's
 * left edge never moves between routes; prose inside limits its own measure
 * (`max-w-2xl`) instead of narrowing the column.
 */
export const Container = ({ className, ...props }: HTMLAttributes<HTMLDivElement>) => (
  <div className={cn("mx-auto w-full max-w-5xl px-(--gutter)", className)} {...props} />
);
