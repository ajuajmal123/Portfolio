import * as React from "react";
import { cn } from "@/lib/utils";

export const buttonVariants = ({
    variant = "primary",
    size = "default",
    className
}: {
    variant?: "primary" | "secondary" | "outline" | "ghost",
    size?: "default" | "sm" | "lg" | "icon",
    className?: string
} = {}) => {
    const variants = {
        primary: "bg-accent text-white hover:bg-accent/90",
        secondary: "bg-card text-primary hover:bg-border",
        outline: "border border-border bg-transparent hover:bg-card text-primary",
        ghost: "hover:bg-card hover:text-primary text-secondary",
    };

    const sizes = {
        default: "h-10 py-2 px-4",
        sm: "h-9 px-3 text-sm",
        lg: "h-11 px-8",
        icon: "h-10 w-10",
    };

    return cn(
        "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
    );
};

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: "primary" | "secondary" | "outline" | "ghost";
    size?: "default" | "sm" | "lg" | "icon";
    asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        if (asChild) {
            const child = React.Children.only(props.children) as React.ReactElement<any>;
            const { children, ...restProps } = props;
            return React.cloneElement(child, {
                className: cn(buttonVariants({ variant, size, className }), child.props.className),
                ...restProps,
                // Assign the ref if necessary
                ...(ref ? { ref } : {})
            } as any);
        }

        return (
            <button
                className={buttonVariants({ variant, size, className })}
                ref={ref}
                {...props}
            />
        );
    }
);
Button.displayName = "Button";

export { Button };
