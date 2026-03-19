import React from "react";
import { cn } from "@/lib/utils";

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    children: React.ReactNode;
    className?: string;
    id?: string;
}

export const Section = React.forwardRef<HTMLElement, SectionProps>(({ children, className, id, ...props }, ref) => {
    return (
        <section
            ref={ref}
            id={id}
            className={cn("py-16 md:py-24", className)}
            {...props}
        >
            {children}
        </section>
    );
});
Section.displayName = "Section";

interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
    children: React.ReactNode;
    className?: string;
}

export function Container({ children, className, ...props }: ContainerProps) {
    return (
        <div
            className={cn("container mx-auto px-4 md:px-6 max-w-7xl", className)}
            {...props}
        >
            {children}
        </div>
    );
}
