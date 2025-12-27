"use client";

import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";

interface AppHeaderProps {
    showBack?: boolean;
    onBack?: () => void;
    title?: string;
    initials?: string;
}

export function AppHeader({
    showBack = false,
    onBack,
    title = "EVENT OS",
    initials = "JD"
}: AppHeaderProps) {
    return (
        <div className="px-5 py-3 bg-gradient-to-b from-slate-900/95 to-transparent flex justify-between items-center shrink-0 z-30">
            {/* Back Button */}
            {showBack ? (
                <motion.button
                    onClick={onBack}
                    className="p-2 -ml-2 rounded-full hover:bg-white/10 transition-colors"
                    whileTap={{ scale: 0.9 }}
                    whileHover={{ scale: 1.05 }}
                >
                    <ChevronLeft className="w-5 h-5 text-white" />
                </motion.button>
            ) : (
                <div className="w-10" />
            )}

            {/* Title */}
            <h1 className="font-bold text-[11px] tracking-[0.15em] text-white/90 uppercase">
                {title}
            </h1>

            {/* Avatar */}
            <motion.div
                className="w-8 h-8 rounded-full flex items-center justify-center text-[10px] font-bold text-white shadow-lg"
                style={{
                    background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                    boxShadow: "0 4px 12px rgba(139, 92, 246, 0.4)"
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
            >
                {initials}
            </motion.div>
        </div>
    );
}

export default AppHeader;
