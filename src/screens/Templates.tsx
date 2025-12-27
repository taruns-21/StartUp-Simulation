"use client";

import { motion } from "framer-motion";
import { Brain, ChevronRight, Star, Plus, Sparkles } from "lucide-react";
import { useSimulation } from "@/store/simulation";
import { mockTemplates } from "@/lib/mockData";

interface TemplatesProps {
    onSelect: (mode: "template" | "scratch") => void;
}

export function Templates({ onSelect }: TemplatesProps) {
    const { setTemplate, setPathTaken, nextScreen, addDecision } = useSimulation();

    const handleTemplateSelect = (template: typeof mockTemplates[0]) => {
        setTemplate(template);
        setPathTaken("template");
        addDecision({
            agentId: 'memory-engine',
            agentName: 'Memory Engine',
            type: 'ai',
            message: `Selected ${template.name} template (${template.matchScore}% match)`
        });
        onSelect("template");
        nextScreen();
    };

    const handleScratch = () => {
        setPathTaken("scratch");
        addDecision({
            agentId: 'memory-engine',
            agentName: 'Memory Engine',
            type: 'user',
            message: "User chose to build from scratch"
        });
        onSelect("scratch");
        nextScreen();
    };

    return (
        <motion.div
            className="flex flex-col h-full"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
        >
            {/* Header with AI Badge */}
            <div className="flex justify-between items-center mb-3">
                <div>
                    <h2 className="text-base font-bold text-white">Pick Your Style</h2>
                    <p className="text-[9px] text-slate-400">Curated events or build your own</p>
                </div>
                <motion.div
                    className="flex items-center gap-1.5 px-2 py-1 rounded-full text-[9px] text-purple-100"
                    style={{
                        background: "linear-gradient(90deg, rgba(108,92,231,0.3), rgba(142,45,226,0.5))",
                        border: "1px solid rgba(108,92,231,0.5)"
                    }}
                >
                    <Sparkles className="w-3 h-3" /> AI CURATED
                </motion.div>
            </div>

            {/* Choice Cards */}
            <div className="space-y-3 flex-1 overflow-y-auto no-scrollbar pb-2">
                {/* Curated Templates Section */}
                <div className="p-3 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/30">
                    <div className="flex items-center gap-2 mb-2">
                        <Brain className="w-4 h-4 text-indigo-400" />
                        <span className="text-xs font-bold text-white">AI-Curated Events</span>
                    </div>
                    <p className="text-[9px] text-slate-400 mb-3">Pick a template and we'll fill in the details</p>

                    <div className="space-y-2">
                        {mockTemplates.map((template) => (
                            <motion.button
                                key={template.id}
                                onClick={() => handleTemplateSelect(template)}
                                className="w-full rounded-xl bg-slate-900/80 border border-white/5 overflow-hidden active:scale-[0.98] transition-all"
                                whileTap={{ scale: 0.98 }}
                            >
                                <div className="h-16 relative">
                                    <img src={template.image} alt={template.name} className="w-full h-full object-cover opacity-70" />
                                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/50 to-transparent" />
                                    <div className="absolute top-1.5 right-1.5 bg-black/70 px-1.5 py-0.5 rounded text-[9px] font-bold text-emerald-400">
                                        ₹{(template.cost / 100000).toFixed(1)}L
                                    </div>
                                    <div className="absolute bottom-1.5 left-1.5 flex items-center gap-1 bg-indigo-500/30 px-1.5 py-0.5 rounded text-[9px]">
                                        <Star className="w-2.5 h-2.5 text-yellow-400 fill-yellow-400" />
                                        <span className="text-white font-medium">{template.matchScore}%</span>
                                    </div>
                                </div>
                                <div className="p-2 flex justify-between items-center">
                                    <div className="text-left">
                                        <h3 className="font-medium text-xs text-white">{template.name}</h3>
                                        <p className="text-[9px] text-slate-400">{template.guests} guests • {template.location}</p>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-slate-500" />
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Scratch Option */}
                <motion.button
                    onClick={handleScratch}
                    className="w-full p-4 border border-dashed border-white/20 rounded-xl text-left hover:border-indigo-500/50 transition-all group"
                    whileTap={{ scale: 0.98 }}
                >
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                            <Plus className="w-5 h-5 text-slate-400 group-hover:text-indigo-400" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white group-hover:text-indigo-400">Build from Scratch</h3>
                            <p className="text-[9px] text-slate-500">Pick your own venue, caterer, and more</p>
                        </div>
                    </div>
                </motion.button>
            </div>
        </motion.div>
    );
}

export default Templates;
