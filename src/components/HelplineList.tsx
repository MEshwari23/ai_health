import React, { useState, useMemo } from "react";
import { Search, Phone, ShieldAlert, HeartPulse, Sparkles, PhoneCall } from "lucide-react";
import { HELPLINES, Helpline } from "../data/helplines";

export default function HelplineList() {
  const [searchTerm, setSearchTerm] = useState("");

  // Search filter
  const filteredHelplines = useMemo(() => {
    return HELPLINES.filter(h => {
      return (
        h.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        h.number.includes(searchTerm) ||
        h.description.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
  }, [searchTerm]);

  // Categorize for nice visual representation
  const categories = useMemo(() => {
    const critical = ["112", "108", "102", "181", "1098"];
    const mental = ["1800-599-0019", "9152987821"];
    const healthMission = ["1075", "104", "14555", "1800-11-6666", "1800-180-8080", "1800-11-0031"];

    return {
      emergency: filteredHelplines.filter(h => critical.includes(h.number)),
      welfare: filteredHelplines.filter(h => healthMission.includes(h.number) && !critical.includes(h.number)),
      mental: filteredHelplines.filter(h => mental.includes(h.number)),
      others: filteredHelplines.filter(h => !critical.includes(h.number) && !healthMission.includes(h.number) && !mental.includes(h.number))
    };
  }, [filteredHelplines]);

  return (
    <div className="space-y-6" id="helplines-panel">
      {/* Search Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg flex flex-col md:flex-row justify-between items-center gap-4">
        <div>
          <h3 className="text-base font-semibold text-white flex items-center gap-2">
            <Phone className="w-5 h-5 text-emerald-400" />
            National Helpline Directory
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Verified health ministry, maternal transport, child lines, and state control numbers.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
          <input
            type="text"
            placeholder="Search helplines, diseases, programs..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-950 text-white placeholder:text-slate-500 border border-slate-800 rounded-xl text-xs focus:outline-none focus:border-emerald-500 transition-colors"
          />
        </div>
      </div>

      {/* Grid segments */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Category: Immediate Emergencies */}
        {categories.emergency.length > 0 && (
          <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 space-y-3 shadow-md">
            <span className="text-[10px] font-extrabold uppercase text-red-400 tracking-wider flex items-center gap-1.5 border-b border-red-500/10 pb-2">
              <ShieldAlert className="w-4 h-4 text-red-500 animate-pulse" />
              Primary Critical Emergencies
            </span>

            <div className="space-y-2.5">
              {categories.emergency.map((helpline, idx) => (
                <div 
                  key={idx}
                  className="bg-red-500/5 hover:bg-red-500/10 border border-red-500/10 rounded-xl p-3 flex justify-between items-center transition-all"
                >
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-white leading-snug">{helpline.name}</h4>
                    <p className="text-[10px] text-slate-400">{helpline.description}</p>
                  </div>
                  <a 
                    href={`tel:${helpline.number}`}
                    className="flex h-8 w-8 rounded-full bg-red-600 hover:bg-red-500 items-center justify-center text-white transition-all shadow-md select-none"
                    title={`Call ${helpline.number}`}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category: Mental Well-being support */}
        {categories.mental.length > 0 && (
          <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 space-y-3 shadow-md">
            <span className="text-[10px] font-extrabold uppercase text-amber-400 tracking-wider flex items-center gap-1.5 border-b border-amber-500/10 pb-2">
              <HeartPulse className="w-4 h-4 text-amber-500 animate-pulse" />
              Mental Health & Rehabilitation Support
            </span>

            <div className="space-y-2.5">
              {categories.mental.map((helpline, idx) => (
                <div 
                  key={idx}
                  className="bg-amber-500/5 hover:bg-amber-500/10 border border-amber-500/10 rounded-xl p-3 flex justify-between items-center transition-all"
                >
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-white leading-snug">{helpline.name}</h4>
                    <p className="text-[10px] text-slate-400">{helpline.description}</p>
                  </div>
                  <a 
                    href={`tel:${helpline.number}`}
                    className="flex h-8 w-8 rounded-full bg-amber-600 hover:bg-amber-500 items-center justify-center text-white transition-all shadow-md select-none"
                    title={`Call ${helpline.number}`}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category: National Health Programs */}
        {categories.welfare.length > 0 && (
          <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 space-y-3 shadow-md md:col-span-2">
            <span className="text-[10px] font-extrabold uppercase text-emerald-400 tracking-wider flex items-center gap-1.5 border-b border-emerald-500/10 pb-2">
              <Sparkles className="w-4 h-4 text-emerald-500 animate-pulse" />
              National Health Mission & Welfare Helpdesks
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {categories.welfare.map((helpline, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl p-3 flex justify-between items-center transition-all"
                >
                  <div className="space-y-0.5">
                    <h4 className="text-xs font-bold text-white leading-snug">{helpline.name}</h4>
                    <p className="text-[10px] text-slate-400">{helpline.description}</p>
                  </div>
                  <a 
                    href={`tel:${helpline.number}`}
                    className="flex h-8 w-8 rounded-full bg-emerald-600 hover:bg-emerald-500 items-center justify-center text-white transition-all shadow-md select-none"
                    title={`Call ${helpline.number}`}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Category: General Specific Programs */}
        {categories.others.length > 0 && (
          <div className="bg-slate-900 border border-slate-800/80 rounded-2xl p-5 space-y-3 shadow-md md:col-span-2">
            <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider flex items-center gap-1.5 border-b border-slate-800 pb-2">
              <Phone className="w-4 h-4 text-slate-400" />
              Additional Health Ministry Helplines
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {categories.others.map((helpline, idx) => (
                <div 
                  key={idx}
                  className="bg-slate-950 hover:bg-slate-900 border border-slate-800 rounded-xl p-3 flex justify-between items-center transition-all"
                >
                  <div className="space-y-0.5 pr-2">
                    <h4 className="text-xs font-bold text-white leading-snug truncate max-w-[160px]" title={helpline.name}>
                      {helpline.name}
                    </h4>
                    <p className="text-[10px] text-slate-400 line-clamp-2" title={helpline.description}>
                      {helpline.description}
                    </p>
                  </div>
                  <a 
                    href={`tel:${helpline.number}`}
                    className="flex h-8 w-8 rounded-full bg-slate-800 hover:bg-slate-700 items-center justify-center text-white transition-all shrink-0 select-none"
                    title={`Call ${helpline.number}`}
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
