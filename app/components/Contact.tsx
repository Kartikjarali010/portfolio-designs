"use client";

import { motion } from "framer-motion";
import AnimatedSection from "./AnimatedSection";
import Section from "./Section";

const contactMethods = [
    {
        name: "Email",
        value: "your.email@example.com",
        link: "mailto:your.email@example.com",
        color: "#EA4335",
        icon: "✉️",
    },
    {
        name: "LinkedIn",
        value: "linkedin.com/in/yourprofile",
        link: "https://linkedin.com/in/yourprofile",
        color: "#4285F4",
        icon: "💼",
    },
    {
        name: "GitHub",
        value: "github.com/yourusername",
        link: "https://github.com/yourusername",
        color: "#FBBC05",
        icon: "💻",
    },
    {
        name: "Twitter",
        value: "@yourusername",
        link: "https://twitter.com/yourusername",
        color: "#34A853",
        icon: "🐦",
    },
];

export default function Contact() {
    return (
        <Section id="contact" title="Get In Touch" subtitle="Let's connect">
            <div className="max-w-4xl mx-auto">
                <AnimatedSection delay={0.2}>
                    <p className="text-xl md:text-2xl text-gray-600 text-center mb-12 leading-relaxed">
                        I'm always open to discussing new projects, creative ideas, or
                        opportunities to be part of your visions. Feel free to reach out!
                    </p>
                </AnimatedSection>

                <div className="grid md:grid-cols-2 gap-6 mb-12">
                    {contactMethods.map((method, index) => (
                        <AnimatedSection key={index} delay={0.3 + index * 0.1}>
                            <motion.a
                                href={method.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.01, y: -4 }}
                                className="block bg-white rounded-[28px] p-8 shadow-[0_2px_4px_0_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] border border-gray-100 hover:shadow-[0_4px_8px_0_rgba(60,64,67,0.3),0_8px_16px_4px_rgba(60,64,67,0.15)] transition-all duration-300"
                            >
                                <div className="flex items-start gap-4">
                                    <div
                                        className="text-4xl"
                                        style={{ filter: `drop-shadow(0 0 8px ${method.color}40)` }}
                                    >
                                        {method.icon}
                                    </div>
                                    <div className="flex-1">
                                        <h3 className="text-xl font-semibold mb-2">{method.name}</h3>
                                        <p className="text-gray-600">{method.value}</p>
                                    </div>
                                </div>
                            </motion.a>
                        </AnimatedSection>
                    ))}
                </div>

                <AnimatedSection delay={0.6}>
                    <div className="bg-gradient-to-r from-[#EA4335] via-[#4285F4] to-[#34A853] rounded-[28px] p-12 text-center shadow-[0_4px_8px_0_rgba(60,64,67,0.3),0_8px_16px_4px_rgba(60,64,67,0.15)]">
                        <h3 className="text-3xl md:text-4xl font-semibold text-white mb-4">
                            Let's Build Something Amazing Together
                        </h3>
                        <p className="text-xl text-white/90 mb-8">
                            Ready to start a conversation?
                        </p>
                        <motion.a
                            href="mailto:your.email@example.com"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="inline-block bg-white text-gray-900 px-8 py-4 rounded-full font-semibold text-lg shadow-[0_2px_4px_0_rgba(60,64,67,0.3),0_4px_8px_3px_rgba(60,64,67,0.15)] hover:shadow-[0_4px_8px_0_rgba(60,64,67,0.3),0_8px_16px_4px_rgba(60,64,67,0.15)] transition-all duration-300"
                        >
                            Send Me a Message
                        </motion.a>
                    </div>
                </AnimatedSection>
            </div>
        </Section>
    );
}

