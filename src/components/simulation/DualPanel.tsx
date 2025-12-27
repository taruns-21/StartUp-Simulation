"use client";

import { ReactNode } from 'react';

interface DualPanelProps {
    phone: ReactNode;
    controlRoom: ReactNode;
}

export function DualPanel({ phone, controlRoom }: DualPanelProps) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
            {/* Main Content */}
            <main className="max-w-[1600px] mx-auto p-4 grid grid-cols-1 lg:grid-cols-12 gap-6 h-screen">

                {/* LEFT: Phone Simulator - 40% on desktop */}
                <div className="lg:col-span-5 xl:col-span-4 flex justify-center items-center">
                    {phone}
                </div>

                {/* RIGHT: Control Room - 60% on desktop */}
                <div className="hidden lg:flex lg:col-span-7 xl:col-span-8 flex-col gap-4 overflow-hidden">
                    {controlRoom}
                </div>
            </main>
        </div>
    );
}
