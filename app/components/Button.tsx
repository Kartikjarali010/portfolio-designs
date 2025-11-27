"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { useState, useRef, MouseEvent } from "react";

interface ButtonProps {
    children: React.ReactNode;
    href: string;
    variant?: "primary" | "secondary";
    className?: string;
}

export default function Button({
    children,
    href,
    variant = "primary",
    className = "",
}: ButtonProps) {
    const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);
    const buttonRef = useRef<HTMLAnchorElement>(null);
    const rippleId = useRef(0);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseYSpring = useSpring(y, { stiffness: 500, damping: 100 });

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["7.5deg", "-7.5deg"]);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-7.5deg", "7.5deg"]);

    const handleMouseMove = (e: MouseEvent<HTMLAnchorElement>) => {
        if (!buttonRef.current) return;

        const rect = buttonRef.current.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
        if (!buttonRef.current) return;

        const rect = buttonRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const newRipple = {
            x,
            y,
            id: rippleId.current++,
        };

        setRipples((prev) => [...prev, newRipple]);

        setTimeout(() => {
            setRipples((prev) => prev.filter((ripple) => ripple.id !== newRipple.id));
        }, 600);
    };

    const isPrimary = variant === "primary";

    return (
        <motion.a
            ref={buttonRef}
            href={href}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            onClick={handleClick}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            whileHover={{ scale: 1.05, z: 50 }}
            whileTap={{ scale: 0.98 }}
            className={`relative px-10 py-5 rounded-full font-semibold text-lg overflow-hidden transition-all duration-300 ${className}`}
        >
            {/* Ripple effects */}
            {ripples.map((ripple) => (
                <motion.span
                    key={ripple.id}
                    className="absolute rounded-full pointer-events-none"
                    style={{
                        left: ripple.x,
                        top: ripple.y,
                        width: 20,
                        height: 20,
                        background: isPrimary
                            ? "rgba(255, 255, 255, 0.6)"
                            : "rgba(66, 133, 244, 0.3)",
                        transform: "translate(-50%, -50%)",
                    }}
                    initial={{ scale: 0, opacity: 1 }}
                    animate={{ scale: 20, opacity: 0 }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                />
            ))}

            {/* Gradient background for primary */}
            {isPrimary && (
                <div className="absolute inset-0 rounded-full overflow-hidden">
                    <div
                        className="absolute inset-0"
                        style={{
                            background: "linear-gradient(135deg, #EA4335 0%, #4285F4 50%, #34A853 100%)",
                        }}
                    />
                    {/* Shimmer effect */}
                    <motion.div
                        className="absolute inset-0"
                        style={{
                            background:
                                "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.3) 50%, transparent 100%)",
                        }}
                        animate={{
                            x: ["-100%", "200%"],
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "linear",
                            repeatDelay: 1,
                        }}
                    />
                </div>
            )}

            {/* Background for secondary */}
            {!isPrimary && (
                <>
                    <div className="absolute inset-0 rounded-full bg-white" />
                    <motion.div
                        className="absolute inset-0 rounded-full border-2 border-gray-200"
                        whileHover={{
                            borderColor: "#4285F4",
                        }}
                        transition={{ duration: 0.3 }}
                    />
                </>
            )}

            {/* Content */}
            <span
                className={`relative z-10 flex items-center justify-center gap-2 ${isPrimary ? "text-white" : "text-gray-900"
                    }`}
                style={{ transform: "translateZ(50px)" }}
            >
                {children}
                {isPrimary ? (
                    <motion.svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        initial={{ x: 0 }}
                        whileHover={{ x: 5 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M13 7l5 5m0 0l-5 5m5-5H6"
                        />
                    </motion.svg>
                ) : (
                    <motion.svg
                        className="w-5 h-5"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                        initial={{ x: 0 }}
                        whileHover={{ x: 3, rotate: 15 }}
                        transition={{ type: "spring", stiffness: 400, damping: 10 }}
                    >
                        <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                        />
                    </motion.svg>
                )}
            </span>

            {/* Glow effect on hover */}
            <motion.div
                className={`absolute inset-0 rounded-full blur-xl opacity-0 -z-10 ${isPrimary
                        ? "bg-gradient-to-r from-[#EA4335] via-[#4285F4] to-[#34A853]"
                        : "bg-[#4285F4]"
                    }`}
                whileHover={{ opacity: 0.4, scale: 1.2 }}
                transition={{ duration: 0.3 }}
            />

            {/* Shadow */}
            <motion.div
                className="absolute inset-0 rounded-full -z-20"
                style={{
                    boxShadow: isPrimary
                        ? "0 10px 40px rgba(66, 133, 244, 0.4), 0 0 20px rgba(234, 67, 53, 0.3)"
                        : "0 4px 20px rgba(0, 0, 0, 0.1)",
                }}
                whileHover={{
                    boxShadow: isPrimary
                        ? "0 15px 50px rgba(66, 133, 244, 0.6), 0 0 30px rgba(234, 67, 53, 0.4)"
                        : "0 8px 30px rgba(0, 0, 0, 0.15)",
                }}
                transition={{ duration: 0.3 }}
            />
        </motion.a>
    );
}

