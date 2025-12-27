"use client";

export function StatusBar() {
    return (
        <div className="relative h-[44px] flex items-center justify-between px-6 pt-2 bg-transparent z-40">
            {/* Time - Left */}
            <span className="text-[14px] font-semibold text-white">9:41</span>

            {/* Center - Dynamic Island space */}
            <div className="w-[90px]" />

            {/* Icons - Right */}
            <div className="flex items-center gap-1.5">
                {/* Cellular Signal */}
                <svg width="18" height="12" viewBox="0 0 18 12" fill="white">
                    <rect x="0" y="6" width="3" height="6" rx="0.5" fillOpacity="0.3" />
                    <rect x="4" y="4" width="3" height="8" rx="0.5" fillOpacity="0.5" />
                    <rect x="8" y="2" width="3" height="10" rx="0.5" fillOpacity="0.7" />
                    <rect x="12" y="0" width="3" height="12" rx="0.5" />
                </svg>

                {/* WiFi */}
                <svg width="16" height="12" viewBox="0 0 16 12" fill="white">
                    <path d="M8 10.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" />
                    <path d="M5 7.5a4.5 4.5 0 016 0" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                    <path d="M2.5 5a7.5 7.5 0 0111 0" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
                </svg>

                {/* Battery */}
                <div className="flex items-center gap-[1px]">
                    <div className="w-[24px] h-[11px] border border-white/50 rounded-[3px] flex items-center p-[2px]">
                        <div className="w-[16px] h-[7px] bg-white rounded-[1px]" />
                    </div>
                    <div className="w-[1.5px] h-[4px] bg-white/50 rounded-r-sm" />
                </div>
            </div>
        </div>
    );
}

export default StatusBar;
