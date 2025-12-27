"use client";

import { ReactNode } from 'react';
import { DeviceFrame } from '@/components/device/DeviceFrame';
import { StatusBar } from '@/components/device/StatusBar';
import { AppHeader } from '@/components/device/AppHeader';
import { AICompanion } from '@/components/ai/AICompanion';
import { useSimulation } from '@/store/simulation';
import Confetti from 'react-confetti';

interface PhoneViewProps {
    children: ReactNode;
}

export function PhoneView({ children }: PhoneViewProps) {
    const { currentScreen, prevScreen, showConfetti } = useSimulation();

    return (
        <div className="relative w-full max-w-[380px]">
            {/* Confetti overlay */}
            {showConfetti && (
                <div className="absolute inset-0 z-50 pointer-events-none">
                    <Confetti
                        width={380}
                        height={780}
                        recycle={false}
                        numberOfPieces={200}
                        gravity={0.3}
                    />
                </div>
            )}

            <DeviceFrame>
                <StatusBar />
                <AppHeader showBack={currentScreen > 0} onBack={prevScreen} />

                <div className="flex-1 overflow-y-auto overflow-x-hidden px-3 py-2 relative no-scrollbar">
                    {/* Ambient background gradient */}
                    <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-72 h-72 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-[80px] pointer-events-none" />

                    {/* Screen content */}
                    <div className="relative z-10 pb-14">
                        {children}
                    </div>

                    {/* AI Companion */}
                    <AICompanion step={currentScreen} />
                </div>
            </DeviceFrame>
        </div>
    );
}
