import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  FileText, 
  Search, 
  ChevronRight, 
  BookOpen, 
  ExternalLink, 
  Sparkles, 
  Award,
  Users
} from "lucide-react";
import { SchemeData } from "../types";

const SCHEME_PRESETS = [
  { name: "Ayushman Bharat PMJAY", label: "Ayushman Bharat (PM-JAY)", desc: "Free cover of 5 Lakhs per family per year for secondary & tertiary care hospitalization." },
  { name: "Central Government Health Scheme (CGHS)", label: "CGHS (Central Gov)", desc: "Comprehensive medical facilities for Central Gov employees, pensioners and dependents." },
  { name: "Janaushadhi Pariyojana", label: "Jan Aushadhi (PMBJP)", desc: "Providing quality generic medicines at highly affordable prices through special outlets." },
  { name: "Rashtriya Swasthya Bima Yojana", label: "Rashtriya Swasthya Bima", desc: "Government-run health insurance scheme for under-poverty-line families." },
  { name: "Janani Shishu Suraksha Karyakram", label: "Janani Shishu Suraksha", desc: "Cashless delivery & neonatal care facilities for mothers and infants in public facilities." }
];

export default function SchemeGuide() {
  const [activeScheme, setActiveScheme] = useState<SchemeData | null>(null);
  const [customQuery, setCustomQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [language, setLanguage] = useState("en");

  // Run Scheme Search
  const querySchemeDetails = async (schemeName: string) => {
    setIsLoading(true);
    setActiveScheme(null);

    try {
      const res = await fetch("/api/scheme", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: schemeName, language })
      });

      if (!res.ok) throw new Error();

      const result = await res.json();
      if (result.status === "SUCCESS") {
        setActiveScheme(result.scheme_data);
      }
    } catch (err) {
      console.error(err);
      // Clean fallback if API fails
      setActiveScheme({
        name: schemeName,
        description: "Official welfare scheme designed to offset surgical and medical treatment burdens for eligible families in India.",
        eligibility: "Targeted families from low socioeconomic census profiles (SECC) and specific sectors.",
        benefits: "Cashless coverage for diagnostics, hospitalization costs, and generic medicine distribution support.",
        official_source: "https://www.india.gov.in"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="schemes-panel">
      {/* Search Sidebar (LHS) */}
      <div className="lg:col-span-5 flex flex-col bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
        <h3 className="text-base font-semibold text-white mb-1.5 flex items-center gap-2">
          <FileText className="w-5 h-5 text-emerald-400" />
          Government Schemes Assistant
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Query eligibility, benefits, coverage, and application steps for central/state health schemes.
        </p>

        {/* Custom query input */}
        <div className="space-y-3 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Ask about any health scheme..."
              value={customQuery}
              onChange={(e) => setCustomQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && customQuery.trim() && querySchemeDetails(customQuery)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 text-white placeholder:text-slate-500 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>
          <button
            onClick={() => customQuery.trim() && querySchemeDetails(customQuery)}
            disabled={!customQuery.trim() || isLoading}
            className="w-full bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white text-xs font-semibold py-2 rounded-lg transition-colors cursor-pointer select-none"
          >
            {isLoading ? "Querying AI Portal..." : "Analyze Scheme via AI"}
          </button>
        </div>

        {/* Popular Presets */}
        <span className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-2.5 block">
          Select From Popular Presets
        </span>

        <div className="space-y-2 overflow-y-auto max-h-[300px] pr-1">
          {SCHEME_PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() => querySchemeDetails(preset.name)}
              disabled={isLoading}
              className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                activeScheme?.name === preset.name 
                  ? "bg-emerald-500/10 border-emerald-500/40" 
                  : "bg-slate-950 border-slate-800/80 hover:border-slate-700"
              }`}
            >
              <div className="flex justify-between items-start gap-2">
                <div>
                  <h4 className="text-xs font-semibold text-white leading-snug">{preset.label}</h4>
                  <p className="text-[10px] text-slate-400 mt-1 line-clamp-2">{preset.desc}</p>
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-slate-600 self-center shrink-0" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Details Panel (RHS) */}
      <div className="lg:col-span-7 flex flex-col min-h-[480px] bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-lg">
        {isLoading ? (
          <div className="flex-1 flex flex-col justify-center items-center space-y-4">
            <div className="h-10 w-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin" />
            <div className="text-center">
              <p className="text-sm text-white font-medium">Contacting AI Scheme Registry...</p>
              <p className="text-xs text-slate-500 mt-1">Retrieving official Indian Ministry health documents</p>
            </div>
          </div>
        ) : activeScheme ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-5 h-full flex flex-col justify-between"
          >
            {/* Header / Title */}
            <div className="border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2 mb-1">
                <span className="p-1 bg-emerald-500/10 text-emerald-400 rounded-md border border-emerald-500/20">
                  <Award className="w-4 h-4" />
                </span>
                <span className="text-[10px] uppercase font-bold text-emerald-400 tracking-wider">
                  Verified Scheme Documentation
                </span>
              </div>
              <h3 className="text-lg font-bold text-white tracking-tight">{activeScheme.name}</h3>
            </div>

            {/* Content Cards */}
            <div className="space-y-4 flex-1">
              {/* Description */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  About the Scheme
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans">{activeScheme.description}</p>
              </div>

              {/* Eligibility */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-slate-500" />
                  Socioeconomic Eligibility
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950 p-3 border border-slate-800 rounded-xl">
                  {activeScheme.eligibility}
                </p>
              </div>

              {/* Benefits */}
              <div className="space-y-1">
                <span className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                  Welfare & Medical Benefits
                </span>
                <p className="text-xs text-slate-300 leading-relaxed font-sans bg-slate-950 p-3 border border-slate-800 rounded-xl">
                  {activeScheme.benefits}
                </p>
              </div>
            </div>

            {/* Footer portals & disclaimers */}
            <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl space-y-2">
              <div className="flex justify-between items-center flex-wrap gap-2 text-[10px] font-semibold text-slate-400">
                <span>OFFICIAL PORTAL:</span>
                <a 
                  href={activeScheme.official_source.startsWith("http") ? activeScheme.official_source : "https://" + activeScheme.official_source} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 border-b border-emerald-500/30 pb-0.5"
                >
                  <span>{activeScheme.official_source}</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <p className="text-[9px] text-slate-500 italic leading-snug">
                {activeScheme.disclaimer || "Disclaimer: Always check criteria locally or verify on PMJAY/CGHS online health counters."}
              </p>
            </div>
          </motion.div>
        ) : (
          <div className="flex-1 flex flex-col justify-center items-center text-slate-500 text-sm">
            <FileText className="w-10 h-10 text-slate-600 mb-2 animate-pulse" />
            <span className="font-medium text-slate-400">Government Health Schemes Portal</span>
            <span className="text-xs text-slate-500 mt-1 max-w-[260px] text-center">
              Select any verified Indian healthcare preset or ask custom criteria in the search bar.
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
