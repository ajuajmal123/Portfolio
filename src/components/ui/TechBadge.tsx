import { cn } from "@/lib/utils";

interface TechBadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    name: string;
}

export function TechBadge({ className, name, ...props }: TechBadgeProps) {
    return (
        <span
            className={cn(
                "inline-flex items-center rounded-full border border-border bg-card px-2.5 py-0.5 text-xs font-semibold text-secondary transition-colors hover:bg-border/50",
                className
            )}
            {...props}
        >
            {name}
        </span>
    );
}
