"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface PremiumCardProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
}

export function PremiumCard({ children, onClick, className = "" }: PremiumCardProps) {
    return (
        <motion.button
            className={`
        relative w-full text-left overflow-hidden rounded-[24px]
        bg-gradient-to-br from-slate-800/90 to-slate-900/95
        border border-white/5
        shadow-[0_4px_6px_rgba(0,0,0,0.1),0_10px_20px_rgba(0,0,0,0.15),0_30px_60px_rgba(0,0,0,0.2),inset_0_1px_0_rgba(255,255,255,0.05)]
        transition-all duration-300
        ${className}
      `}
            onClick={onClick}
            whileTap={{ scale: 0.97 }}
            whileHover={{
                y: -4,
                scale: 1.02,
                boxShadow: "0 8px 12px rgba(0,0,0,0.15), 0 20px 40px rgba(0,0,0,0.2), 0 40px 80px rgba(108,92,231,0.15)"
            }}
        >
            {/* Gradient border glow on hover */}
            <motion.div
                className="absolute inset-0 rounded-[24px] pointer-events-none"
                style={{
                    background: "linear-gradient(135deg, rgba(108,92,231,0.3), rgba(255,111,216,0.1))",
                    opacity: 0,
                    mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                    WebkitMaskComposite: "xor",
                    maskComposite: "exclude",
                    padding: "1px"
                }}
                whileHover={{ opacity: 1 }}
            />

            {children}
        </motion.button>
    );
}

export default PremiumCard;
