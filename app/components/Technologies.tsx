"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Section from "./Section";

interface Technology {
    name: string;
    category: string;
    color: string;
}

const technologies: Technology[] = [
    { name: "React", category: "Frontend", color: "#EA4335" },
    { name: "Next.js", category: "Frontend", color: "#4285F4" },
    { name: "TypeScript", category: "Language", color: "#FBBC05" },
    { name: "JavaScript", category: "Language", color: "#34A853" },
    { name: "Node.js", category: "Backend", color: "#EA4335" },
    { name: "Python", category: "Language", color: "#4285F4" },
    { name: "MongoDB", category: "Database", color: "#FBBC05" },
    { name: "PostgreSQL", category: "Database", color: "#34A853" },
    { name: "Git", category: "Tools", color: "#EA4335" },
    { name: "Docker", category: "Tools", color: "#4285F4" },
    { name: "AWS", category: "Cloud", color: "#FBBC05" },
    { name: "Firebase", category: "Backend", color: "#34A853" },
];

const colors = ["#EA4335", "#4285F4", "#FBBC05", "#34A853"];

export default function Technologies() {
    return (
        <Section id="technologies" title="Technologies" subtitle="Tools & skills I work with">
            <AnimatedSection delay={0.2}>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                    {technologies.map((tech, index) => {
                        const colorIndex = index % colors.length;
                        const techColor = colors[colorIndex];

                        return (
                            <motion.div
                                key={index}
                                whileHover={{ scale: 1.03, y: -4 }}
                                className="bg-white rounded-[28px] p-6 shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] border border-gray-100 hover:shadow-[0_2px_4px_0_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] transition-all duration-300 cursor-pointer"
                            >
                                <div className="flex flex-col items-center text-center">
                                    <div
                                        className="w-12 h-12 rounded-full mb-4 flex items-center justify-center text-white font-bold text-lg"
                                        style={{ backgroundColor: techColor }}
                                    >
                                        {tech.name[0]}
                                    </div>
                                    <h3 className="text-lg font-semibold mb-1">{tech.name}</h3>
                                    <p className="text-sm text-gray-500">{tech.category}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </AnimatedSection>
        </Section>
    );
}

