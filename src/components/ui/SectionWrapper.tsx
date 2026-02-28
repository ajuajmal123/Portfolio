import { cn } from "@/lib/utils";
import { Container } from "@/components/ui/Container";

interface SectionWrapperProps extends React.HTMLAttributes<HTMLElement> {
    id?: string;
    containerClassName?: string;
}

export function SectionWrapper({
    className,
    containerClassName,
    children,
    ...props
}: SectionWrapperProps) {
    return (
        <section
            className={cn("py-24 relative overflow-hidden", className)}
            {...props}
        >
            <Container className={containerClassName}>
                {children}
            </Container>
        </section>
    );
}
