"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Section from "./Section";

interface Project {
    title: string;
    description: string;
    tech: string[];
    year: string;
    color: string;
}

const projects: Project[] = [
    {
        title: "Project One",
        description: "A comprehensive web application built with modern technologies. Features include real-time updates, user authentication, and responsive design.",
        tech: ["React", "Node.js", "MongoDB"],
        year: "2024",
        color: "#EA4335",
    },
    {
        title: "Project Two",
        description: "An innovative mobile app that solves everyday problems. Built with cross-platform compatibility and intuitive user interface.",
        tech: ["React Native", "Firebase", "TypeScript"],
        year: "2024",
        color: "#4285F4",
    },
    {
        title: "Project Three",
        description: "A data analytics dashboard with interactive visualizations. Provides insights and helps make data-driven decisions.",
        tech: ["Python", "D3.js", "PostgreSQL"],
        year: "2023",
        color: "#FBBC05",
    },
    {
        title: "Project Four",
        description: "An e-commerce platform with secure payment integration. Features include product management, cart functionality, and order tracking.",
        tech: ["Next.js", "Stripe", "Prisma"],
        year: "2023",
        color: "#34A853",
    },
];

export default function Projects() {
    return (
        <Section id="projects" title="Projects" subtitle="Things I've built">
            <div className="space-y-8">
                {projects.map((project, index) => (
                    <AnimatedSection key={index} delay={index * 0.1}>
                        <motion.div
                            whileHover={{ scale: 1.01, y: -4 }}
                            className="bg-white rounded-[28px] p-8 md:p-12 shadow-[0_2px_4px_0_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] border border-gray-100 hover:shadow-[0_4px_8px_0_rgba(60,64,67,0.3),0_8px_16px_4px_rgba(60,64,67,0.15)] transition-all duration-300"
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                                <div className="flex-1">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div
                                            className="w-4 h-4 rounded-full"
                                            style={{ backgroundColor: project.color }}
                                        />
                                        <h3 className="text-3xl md:text-4xl font-semibold">
                                            {project.title}
                                        </h3>
                                        <span className="text-gray-400 text-sm font-medium">
                                            {project.year}
                                        </span>
                                    </div>
                                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                        {project.description}
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech, techIndex) => (
                                            <span
                                                key={techIndex}
                                                className="px-4 py-2 rounded-full bg-gray-100 text-gray-700 text-sm font-medium"
                                            >
                                                {tech}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatedSection>
                ))}
            </div>
        </Section>
    );
}

