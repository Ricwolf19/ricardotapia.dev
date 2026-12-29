import type { Technology } from "@/types";
import { badgeVariants } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";

/** Technologies as pills, each linking to its official site. */
export const TechBadges = ({
  technologies,
  className,
}: {
  technologies: Technology[];
  className?: string;
}) => (
  <ul className={cn("flex flex-wrap gap-1.5", className)}>
    {technologies.map((tech) => (
      <li key={tech.slug}>
        <a
          href={tech.url}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            badgeVariants(),
            "hover:border-foreground/40 hover:text-foreground min-h-6",
          )}
        >
          {tech.name}
        </a>
      </li>
    ))}
  </ul>
);
