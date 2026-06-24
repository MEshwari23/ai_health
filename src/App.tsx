import React, { useState } from "react";
import { motion } from "motion/react";
import { 
  Heart, 
  MessageCircle, 
  MapPin, 
  FileText, 
  PhoneCall, 
  ShieldAlert, 
  AlertTriangle 
} from "lucide-react";
import ChatAssistant from "./components/ChatAssistant";
import HospitalFinder from "./components/HospitalFinder";
import SchemeGuide from "./components/SchemeGuide";
import HelplineList from "./components/HelplineList";

type Tab = "chat" | "hospitals" | "schemes" | "helplines";

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>("chat");

  const tabs = [
    { id: "chat" as const, label: "AI Medical Consultant", icon: MessageCircle, desc: "Symptom & Care Guide" },
    { id: "hospitals" as const, label: "Nearby Hospital Finder", icon: MapPin, desc: "Trauma & Health Hubs" },
    { id: "schemes" as const, label: "Welfare Schemes", icon: FileText, desc: "Indian Government Aids" },
    { id: "helplines" as const, label: "Emergency Directory", icon: PhoneCall, desc: "24/7 National Helplines" }
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans flex flex-col justify-between">
      {/* ⚠️ Critical Emergency Banner */}
      <div className="bg-red-950/90 border-b border-red-500/20 text-red-200 text-xs px-6 py-2.5 flex items-center justify-between gap-3 font-mono">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-red-500 animate-pulse shrink-0" />
          <span><strong>EMERGENCY WARNING:</strong> If you are experiencing sudden chest pain, severe breathing difficulty, or heavy bleeding, please dial <strong>108 (Ambulance)</strong> or <strong>112</strong> immediately.</span>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <a href="tel:108" className="bg-red-600 hover:bg-red-500 text-white font-bold px-2.5 py-0.5 rounded-md text-[10px] select-none transition-all">
            Call 108
          </a>
          <a href="tel:112" className="bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold px-2.5 py-0.5 rounded-md text-[10px] select-none transition-all">
            Call 112
          </a>
        </div>
      </div>

      {/* Main Header / Navigation rail */}
      <header className="border-b border-slate-900 bg-slate-950 px-6 py-5 sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Branded Title */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <Heart className="w-5 h-5 text-slate-950 fill-slate-950 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-extrabold tracking-tight text-white">SWASTHYA SETU AI</h1>
                <span className="text-[10px] bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded-full font-bold">
                  v1.0 (PROTOTYPE)
                </span>
              </div>
              <p className="text-xs text-slate-400">स्वास्थ्य सेतु • Multilingual Rural & Regional Healthcare Platform</p>
            </div>
          </div>

          {/* Quick Info */}
          <div className="flex items-center gap-3 text-xs font-semibold text-slate-400">
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
            <span>Empowered by Gemini AI Reasoning</span>
          </div>
        </div>
      </header>

      {/* Main Container / Content Slot */}
      <main className="max-w-7xl mx-auto w-full px-6 py-8 flex-1 flex flex-col gap-8">
        {/* Navigation Tabs bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-900/60 p-2 border border-slate-800 rounded-2xl">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative px-4 py-3 rounded-xl transition-all text-left flex items-start gap-3 cursor-pointer group ${
                  isActive 
                    ? "bg-emerald-600/10 border border-emerald-500/30 text-white" 
                    : "border border-transparent hover:bg-slate-800/40 text-slate-400 hover:text-slate-200"
                }`}
              >
                {/* Visual Accent bar for active tab */}
                {isActive && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 border-2 border-emerald-500 rounded-xl pointer-events-none"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                
                <Icon className={`w-5 h-5 mt-0.5 shrink-0 ${isActive ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-400"}`} />
                <div className="leading-tight">
                  <span className="text-xs font-bold block">{tab.label}</span>
                  <span className="text-[10px] text-slate-500 group-hover:text-slate-400 block mt-0.5">{tab.desc}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Dynamic Panel Display */}
        <div className="flex-1">
          {activeTab === "chat" && <ChatAssistant />}
          {activeTab === "hospitals" && <HospitalFinder />}
          {activeTab === "schemes" && <SchemeGuide />}
          {activeTab === "helplines" && <HelplineList />}
        </div>
      </main>

      {/* Footer / Medical Disclaimer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="space-y-1">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">
              🩺 Standard Clinical Disclaimer
            </span>
            <p className="text-[10px] text-slate-400 max-w-4xl leading-relaxed">
              Swasthya Setu AI provides health guidelines, symptom overviews, and wellness counseling powered by general AI datasets. It is not an active licensed medical practitioner. It does not provide prescriptions, definitive diagnostic declarations, or emergency overrides. Always consult a certified physician for clinical diagnosis. If you are experiencing serious critical distress, dial 108 or 112 for primary medical response.
            </p>
          </div>
          <div className="text-[10px] font-mono text-slate-500 text-right self-end">
            © 2026 Swasthya Setu AI • Rural Health Welfare Initiative
          </div>
        </div>
      </footer>
    </div>
  );
}
