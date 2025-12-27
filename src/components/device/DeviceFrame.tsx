"use client";

import { ReactNode } from "react";

interface DeviceFrameProps {
    children: ReactNode;
}

export function DeviceFrame({ children }: DeviceFrameProps) {
    return (
        <div className="flex justify-center items-start pt-2">
            {/* iPhone-like device frame */}
            <div
                className="relative w-[320px] max-w-[320px] bg-slate-900 rounded-[48px] overflow-hidden shadow-2xl"
                style={{
                    aspectRatio: "9/19.5",
                    maxHeight: "calc(100vh - 140px)",
                    boxShadow: `
            0 50px 100px -20px rgba(0, 0, 0, 0.7),
            0 0 0 12px #1e293b,
            inset 0 1px 0 rgba(255, 255, 255, 0.05)
          `
                }}
            >
                {/* Inner notch styling */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[140px] h-[32px] bg-slate-900 rounded-b-[20px] z-50" />

                {/* Device content */}
                <div className="relative w-full h-full flex flex-col bg-[#0f172a] overflow-hidden">
                    {children}
                </div>
            </div>
        </div>
    );
}

export default DeviceFrame;
