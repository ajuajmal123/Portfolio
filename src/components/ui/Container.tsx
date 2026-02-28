import { cn } from "@/lib/utils";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> { }

export function Container({ className, children, ...props }: ContainerProps) {
    return (
        <div
            className={cn("max-w-6xl mx-auto px-6 w-full", className)}
            {...props}
        >
            {children}
        </div>
    );
}
