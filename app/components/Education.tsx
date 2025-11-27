"use client";

import AnimatedSection from "./AnimatedSection";
import Section from "./Section";

interface EducationItem {
    degree: string;
    institution: string;
    period: string;
    description: string;
    achievements: string[];
    color: string;
}

const education: EducationItem[] = [
    {
        degree: "Bachelor of Engineering",
        institution: "Your University",
        period: "2020 - 2024",
        description: "Pursuing a degree in Computer Science/Engineering with focus on software development and system design.",
        achievements: [
            "Maintained GPA: 3.8/4.0",
            "Dean's List: 3 semesters",
            "Relevant Coursework: Data Structures, Algorithms, Database Systems, Web Development",
        ],
        color: "#EA4335",
    },
    {
        degree: "High School Diploma",
        institution: "Your High School",
        period: "2016 - 2020",
        description: "Completed high school with focus on science and mathematics.",
        achievements: [
            "Graduated with Honors",
            "Mathematics and Science Excellence Awards",
        ],
        color: "#4285F4",
    },
];

export default function Education() {
    return (
        <Section id="education" title="Education" subtitle="My academic journey">
            <div className="space-y-16">
                {education.map((edu, index) => (
                    <AnimatedSection key={index} delay={index * 0.2}>
                        <div className="flex gap-8">
                            <div className="flex flex-col items-center">
                                <div
                                    className="w-6 h-6 rounded-full border-4 border-white shadow-lg"
                                    style={{ backgroundColor: edu.color }}
                                />
                                {index < education.length - 1 && (
                                    <div className="w-1 h-full bg-gradient-to-b from-gray-200 to-transparent mt-4" />
                                )}
                            </div>
                            <div className="flex-1 pb-16">
                                <div className="bg-white rounded-[28px] p-8 md:p-12 shadow-[0_2px_4px_0_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] border border-gray-100">
                                    <h3 className="text-3xl md:text-4xl font-semibold mb-2">
                                        {edu.degree}
                                    </h3>
                                    <p className="text-xl text-gray-600 mb-2">{edu.institution}</p>
                                    <p className="text-sm text-gray-400 mb-6">{edu.period}</p>
                                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                                        {edu.description}
                                    </p>
                                    <div className="space-y-2">
                                        <h4 className="text-lg font-semibold mb-3">Key Achievements:</h4>
                                        <ul className="space-y-2">
                                            {edu.achievements.map((achievement, achIndex) => (
                                                <li key={achIndex} className="flex items-start gap-3">
                                                    <span
                                                        className="text-xl mt-1"
                                                        style={{ color: edu.color }}
                                                    >
                                                        •
                                                    </span>
                                                    <span className="text-gray-700">{achievement}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                ))}
            </div>
        </Section>
    );
}

