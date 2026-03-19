"use client";

import React from "react";
import { motion, HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: "primary" | "secondary" | "accent" | "outline" | "ghost";
    size?: "sm" | "md" | "lg";
    icon?: LucideIcon;
    iconPosition?: "left" | "right";
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    (
        {
            className,
            variant = "primary",
            size = "md",
            icon: Icon,
            iconPosition = "right",
            children,
            ...props
        },
        ref
    ) => {
        const baseStyles =
            "inline-flex items-center justify-center gap-2 rounded-sm font-heading font-medium tracking-wide transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 relative overflow-hidden group";

        const variants = {
            primary:
                "bg-primary text-background hover:bg-primary/90 focus-visible:ring-primary shadow-[0_0_15px_rgba(0,229,255,0.5)] hover:shadow-[0_0_25px_rgba(0,229,255,0.7)]",
            secondary:
                "bg-secondary text-white hover:bg-secondary/90 focus-visible:ring-secondary shadow-[0_0_15px_rgba(123,97,255,0.5)]",
            accent:
                "bg-accent text-white hover:bg-accent/90 focus-visible:ring-accent shadow-[0_0_15px_rgba(255,0,122,0.5)]",
            outline:
                "border border-white/20 bg-transparent text-white hover:bg-white/10 hover:border-white/40",
            ghost: "text-white hover:bg-white/10",
        };

        const sizes = {
            sm: "h-9 px-4 text-sm",
            md: "h-12 px-6 text-base",
            lg: "h-14 px-8 text-lg",
        };

        return (
            <motion.button
                ref={ref}
                className={cn(baseStyles, variants[variant], sizes[size], className)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                {...props}
            >
                {/* Shine effect on hover */}
                <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent z-10" />

                {Icon && iconPosition === "left" && <Icon className="w-5 h-5 z-20" />}
                <span className="z-20">{children as React.ReactNode}</span>
                {Icon && iconPosition === "right" && <Icon className="w-5 h-5 z-20" />}
            </motion.button>
        );
    }
);
Button.displayName = "Button";
