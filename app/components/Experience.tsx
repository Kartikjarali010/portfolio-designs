"use client";

import AnimatedSection from "./AnimatedSection";
import Section from "./Section";

interface ExperienceItem {
    role: string;
    company: string;
    period: string;
    description: string;
    color: string;
}

const experiences: ExperienceItem[] = [
    {
        role: "Software Engineering Intern",
        company: "Tech Company",
        period: "Summer 2024",
        description: "Developed and maintained web applications using React and Node.js. Collaborated with cross-functional teams to deliver high-quality software solutions.",
        color: "#EA4335",
    },
    {
        role: "Frontend Developer",
        company: "Startup Inc",
        period: "2023 - 2024",
        description: "Built responsive user interfaces and improved user experience. Implemented new features and optimized application performance.",
        color: "#4285F4",
    },
    {
        role: "Freelance Developer",
        company: "Various Clients",
        period: "2022 - Present",
        description: "Worked on diverse projects including web applications, mobile apps, and API development. Delivered solutions tailored to client needs.",
        color: "#FBBC05",
    },
];

export default function Experience() {
    return (
        <Section id="experience" title="Experience" subtitle="Where I've worked">
            <div className="space-y-12">
                {experiences.map((exp, index) => (
                    <AnimatedSection key={index} delay={index * 0.15}>
                        <div className="flex gap-8">
                            <div className="flex flex-col items-center">
                                <div
                                    className="w-6 h-6 rounded-full mb-2 shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)]"
                                    style={{ backgroundColor: exp.color }}
                                />
                                {index < experiences.length - 1 && (
                                    <div className="w-1 h-full bg-gradient-to-b from-gray-200 to-transparent" />
                                )}
                            </div>
                            <div className="flex-1 pb-12">
                                <div className="bg-white rounded-[28px] p-6 md:p-8 shadow-[0_1px_2px_0_rgba(60,64,67,0.3),0_1px_3px_1px_rgba(60,64,67,0.15)] border border-gray-100">
                                    <h3 className="text-2xl md:text-3xl font-semibold mb-2">
                                        {exp.role}
                                    </h3>
                                    <p className="text-xl text-gray-600 mb-2">{exp.company}</p>
                                    <p className="text-sm text-gray-400 mb-4">{exp.period}</p>
                                    <p className="text-lg text-gray-700 leading-relaxed">
                                        {exp.description}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                ))}
            </div>
        </Section>
    );
}

