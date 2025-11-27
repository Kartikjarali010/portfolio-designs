"use client";

import AnimatedSection from "./AnimatedSection";
import Section from "./Section";

export default function About() {
    return (
        <Section id="about" title="About Me" subtitle="Get to know me better">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <AnimatedSection delay={0.2}>
                    <div className="space-y-6">
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                            Hi, I'm <span className="font-semibold" style={{ color: "#4285F4" }}>Your Name</span>,
                            a passionate engineer with a love for creating innovative solutions
                            and bringing ideas to life through code.
                        </p>
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                            Currently pursuing my engineering degree, I've been building projects
                            that combine creativity with technical excellence. I enjoy working on
                            challenging problems and learning new technologies.
                        </p>
                        <p className="text-lg md:text-xl text-gray-700 leading-relaxed">
                            When I'm not coding, you can find me exploring new technologies,
                            contributing to open-source projects, or working on personal side projects.
                        </p>
                    </div>
                </AnimatedSection>
                <AnimatedSection delay={0.4}>
                    <div className="relative">
                        <div className="aspect-square rounded-[28px] bg-gradient-to-br from-[#EA4335] via-[#4285F4] to-[#34A853] p-[3px] shadow-[0_4px_8px_0_rgba(60,64,67,0.3),0_8px_16px_4px_rgba(60,64,67,0.15)]">
                            <div className="w-full h-full bg-white rounded-[25px] flex items-center justify-center">
                                <div className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#EA4335] via-[#4285F4] to-[#34A853]">
                                    EN
                                </div>
                            </div>
                        </div>
                    </div>
                </AnimatedSection>
            </div>
        </Section>
    );
}

