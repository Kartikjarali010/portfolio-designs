"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Button from "./Button";

export default function Hero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            setMousePosition({
                x: (e.clientX / window.innerWidth - 0.5) * 20,
                y: (e.clientY / window.innerHeight - 0.5) * 20,
            });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    return (
        <section
            id="home"
            className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-b from-white to-gray-50"
        >
            {/* Animated background elements */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-20 left-20 w-72 h-72 rounded-full bg-[#EA4335] opacity-10 blur-3xl"
                    animate={{
                        x: mousePosition.x,
                        y: mousePosition.y,
                    }}
                    transition={{ type: "spring", stiffness: 50 }}
                />
                <motion.div
                    className="absolute bottom-20 right-20 w-96 h-96 rounded-full bg-[#4285F4] opacity-10 blur-3xl"
                    animate={{
                        x: -mousePosition.x,
                        y: -mousePosition.y,
                    }}
                    transition={{ type: "spring", stiffness: 50 }}
                />
                <motion.div
                    className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full bg-[#34A853] opacity-10 blur-3xl"
                    animate={{
                        x: mousePosition.y,
                        y: mousePosition.x,
                    }}
                    transition={{ type: "spring", stiffness: 50 }}
                />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 lg:px-16 xl:px-24 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <motion.h1
                        className="text-6xl md:text-7xl lg:text-8xl font-bold mb-6 tracking-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.8 }}
                    >
                        <span className="block">Hello, I'm</span>
                        <span className="block bg-gradient-to-r from-[#EA4335] via-[#4285F4] to-[#34A853] bg-clip-text text-transparent">
                            Your Name
                        </span>
                    </motion.h1>

                    <motion.p
                        className="text-xl md:text-2xl lg:text-3xl text-gray-600 mb-12 font-light"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                    >
                        Engineering Student & Software Developer
                    </motion.p>

                    <motion.div
                        className="flex flex-col sm:flex-row gap-6 justify-center items-center"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.8 }}
                    >
                        <Button href="#projects" variant="primary">
                            View My Work
                        </Button>
                        <Button
                            href="#contact"
                            variant="secondary"
                            className="bg-white border-2 border-gray-200 hover:border-[#4285F4] hover:bg-gray-50"
                        >
                            Get In Touch
                        </Button>
                    </motion.div>
                </motion.div>

                <motion.div
                    className="mt-24"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 1 }}
                >
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="inline-block"
                    >
                        <svg
                            className="w-6 h-6 text-gray-400"
                            fill="none"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                        </svg>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}

