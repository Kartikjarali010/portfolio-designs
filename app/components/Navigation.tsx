"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const navItems = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Technologies", href: "#technologies" },
    { name: "Education", href: "#education" },
    { name: "Contact", href: "#contact" },
];

export default function Navigation() {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled
                ? "bg-white/80 backdrop-blur-xl shadow-lg"
                : "bg-transparent"
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 xl:px-24">
                <div className="flex items-center justify-between h-20">
                    <motion.a
                        href="#home"
                        className="text-2xl font-bold bg-gradient-to-r from-[#EA4335] via-[#4285F4] to-[#34A853] bg-clip-text text-transparent"
                        whileHover={{ scale: 1.05 }}
                    >
                        Portfolio
                    </motion.a>
                    <div className="hidden md:flex items-center gap-8">
                        {navItems.map((item, index) => (
                            <motion.a
                                key={index}
                                href={item.href}
                                className="text-gray-700 hover:text-gray-900 font-medium transition-colors"
                                whileHover={{ y: -2 }}
                            >
                                {item.name}
                            </motion.a>
                        ))}
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}

