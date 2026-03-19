"use client";

import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionProps extends HTMLMotionProps<"section"> {
    containerClassName?: string;
    delay?: number;
}

export const Section = ({
    className,
    containerClassName,
    children,
    delay = 0,
    ...props
}: SectionProps) => {
    return (
        <motion.section
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            className={cn("w-full py-20 md:py-32 relative", className)}
            {...props}
        >
            <div className={cn("container mx-auto px-4 md:px-6", containerClassName)}>
                {children as React.ReactNode}
            </div>
        </motion.section>
    );
};
