"use client";

import { ReactNode } from "react";
import AnimatedSection from "./AnimatedSection";

interface SectionProps {
    id: string;
    title: string;
    subtitle?: string;
    children: ReactNode;
    className?: string;
}

export default function Section({
    id,
    title,
    subtitle,
    children,
    className = "",
}: SectionProps) {
    return (
        <section
            id={id}
            className={`min-h-screen flex flex-col justify-center py-24 px-6 md:px-12 lg:px-16 xl:px-24 ${className}`}
        >
            <AnimatedSection>
                <div className="max-w-6xl mx-auto w-full">
                    <div className="mb-16">
                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-4 tracking-tight">
                            {title}
                        </h2>
                        {subtitle && (
                            <p className="text-xl md:text-2xl text-gray-600 font-light">
                                {subtitle}
                            </p>
                        )}
                    </div>
                    {children}
                </div>
            </AnimatedSection>
        </section>
    );
}

