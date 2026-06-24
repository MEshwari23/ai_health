import React, { useState, useMemo } from "react";
import { motion } from "motion/react";
import { 
  Search, 
  MapPin, 
  Phone, 
  Building2, 
  Check, 
  ChevronRight, 
  Compass, 
  Navigation 
} from "lucide-react";
import { HOSPITALS, Hospital } from "../data/hospitals";

export default function HospitalFinder() {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<"All" | "Private" | "Government">("All");
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(HOSPITALS[0]);
  const [routeInfo, setRouteInfo] = useState<string | null>(null);

  // Available unique areas
  const areas = useMemo(() => {
    const set = new Set(HOSPITALS.map(h => h.area));
    return Array.from(set);
  }, []);

  // Filtered hospitals
  const filteredHospitals = useMemo(() => {
    return HOSPITALS.filter(hospital => {
      const matchesSearch = 
        hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.area.toLowerCase().includes(searchTerm.toLowerCase()) ||
        hospital.address.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesType = typeFilter === "All" || hospital.type === typeFilter;

      return matchesSearch && matchesType;
    });
  }, [searchTerm, typeFilter]);

  // Handle hospital select & calculate mock routing
  const handleSelectHospital = (hospital: Hospital) => {
    setSelectedHospital(hospital);
    
    // Create an elegant mock routing steps set based on geographic details
    const isGovt = hospital.type === "Government";
    const routeSteps = [
      `Head toward nearest main road from your current location`,
      `Turn right onto outer corridor road towards ${hospital.area}`,
      `Continue past prominent junctions toward ${hospital.address}`,
      `Arrive at ${hospital.name} (${hospital.type} facility) on your left.`
    ];
    setRouteInfo(routeSteps.join(" ➔ "));
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="hospitals-panel">
      {/* Search & Listing Side (LHS) */}
      <div className="lg:col-span-5 flex flex-col h-[580px] bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg overflow-hidden">
        <h3 className="text-base font-semibold text-white mb-1.5 flex items-center gap-2">
          <Building2 className="w-5 h-5 text-emerald-400" />
          Nearby Hospital Finder
        </h3>
        <p className="text-xs text-slate-400 mb-4">
          Locate health centers, critical trauma hospitals, or state government institutions.
        </p>

        {/* Filter Toolbar */}
        <div className="space-y-3 mb-4">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search by area or hospital name..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-slate-950 text-white placeholder:text-slate-500 border border-slate-800 rounded-xl text-sm focus:outline-none focus:border-emerald-500 transition-colors"
            />
          </div>

          {/* Type filters */}
          <div className="flex gap-2">
            {(["All", "Private", "Government"] as const).map(type => (
              <button
                key={type}
                onClick={() => setTypeFilter(type)}
                className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-all cursor-pointer ${
                  typeFilter === type
                    ? "bg-emerald-600 text-white shadow-xs"
                    : "bg-slate-950 border border-slate-800 text-slate-400 hover:text-slate-300"
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* List scroll container */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {filteredHospitals.length === 0 ? (
            <div className="text-center py-10 text-slate-500 text-sm">
              No matching health centers found in this sector.
            </div>
          ) : (
            filteredHospitals.map(hospital => (
              <div
                key={hospital.name}
                onClick={() => handleSelectHospital(hospital)}
                className={`p-3 rounded-xl border transition-all cursor-pointer flex justify-between items-center ${
                  selectedHospital?.name === hospital.name
                    ? "bg-emerald-500/10 border-emerald-500/40"
                    : "bg-slate-950 border-slate-800/80 hover:border-slate-700"
                }`}
              >
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-white leading-snug">
                    {hospital.name}
                  </h4>
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] uppercase px-1.5 py-0.5 rounded-sm font-bold ${
                      hospital.type === "Government"
                        ? "bg-amber-500/10 text-amber-400 border border-amber-500/20"
                        : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                    }`}>
                      {hospital.type}
                    </span>
                    <span className="text-[10px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-2.5 h-2.5" />
                      {hospital.area}
                    </span>
                  </div>
                </div>
                <ChevronRight className={`w-4 h-4 ${
                  selectedHospital?.name === hospital.name ? "text-emerald-400" : "text-slate-600"
                }`} />
              </div>
            ))
          )}
        </div>
      </div>

      {/* Map Display & Routing (RHS) */}
      <div className="lg:col-span-7 flex flex-col h-[580px] bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
        {selectedHospital ? (
          <div className="flex flex-col h-full space-y-4">
            {/* Header / Active Details */}
            <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
              <div className="space-y-1">
                <span className="text-[9px] font-bold text-emerald-400 uppercase tracking-widest">
                  Active Coordinates Selected
                </span>
                <h4 className="text-sm font-semibold text-white">{selectedHospital.name}</h4>
                <p className="text-xs text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {selectedHospital.address}
                </p>
              </div>

              {/* Call Action */}
              <a
                href={`tel:${selectedHospital.phone}`}
                className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-medium text-xs px-3.5 py-2 rounded-xl transition-all shadow-md cursor-pointer select-none"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Center</span>
              </a>
            </div>

            {/* Interactive Grid Map (Mock SVG plotter representing Bangalore geographic sector) */}
            <div className="flex-1 bg-slate-950 border border-slate-800 rounded-xl relative overflow-hidden flex items-center justify-center p-4">
              {/* Compass Indicator */}
              <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-slate-900/80 border border-slate-800 px-2 py-1 rounded-lg text-[10px] font-semibold text-slate-400 select-none">
                <Compass className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
                <span>GPS Simulator active</span>
              </div>

              {/* Radial Plot grid lines */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-35" />

              {/* Interactive Vector Overlay */}
              <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
                {/* Simulated center point for user location */}
                <circle cx="50%" cy="50%" r="5" fill="#10b981" />
                <circle cx="50%" cy="50%" r="18" fill="none" stroke="#10b981" strokeWidth="1" strokeDasharray="3" className="animate-ping" />
                
                {/* Calculated Vector lines linking User (center) to Hospital coordinates */}
                <line 
                  x1="50%" 
                  y1="50%" 
                  x2={`${50 + (selectedHospital.lng - 77.58) * 180}%`} 
                  y2={`${50 - (selectedHospital.lat - 12.92) * 180}%`} 
                  stroke="#10b981" 
                  strokeWidth="2" 
                  strokeDasharray="4"
                />

                {/* Plot circle for the hospital */}
                <circle 
                  cx={`${50 + (selectedHospital.lng - 77.58) * 180}%`} 
                  cy={`${50 - (selectedHospital.lat - 12.92) * 180}%`} 
                  r="7" 
                  fill="#10b981" 
                  className="animate-pulse"
                />
              </svg>

              {/* Overlay card for GPS telemetry */}
              <div className="absolute bottom-3 left-3 bg-slate-900/95 border border-slate-800 p-3 rounded-lg text-[10px] space-y-1 text-slate-400 shadow-lg min-w-[140px] select-none">
                <div className="flex justify-between">
                  <span>LAT:</span>
                  <span className="font-mono text-white font-semibold">{selectedHospital.lat.toFixed(4)}</span>
                </div>
                <div className="flex justify-between">
                  <span>LNG:</span>
                  <span className="font-mono text-white font-semibold">{selectedHospital.lng.toFixed(4)}</span>
                </div>
                <div className="flex justify-between">
                  <span>SECTOR:</span>
                  <span className="font-mono text-white font-semibold">{selectedHospital.area}</span>
                </div>
              </div>

              <div className="z-10 text-center space-y-1 px-4 py-2 bg-slate-900/80 backdrop-blur-xs border border-slate-800 rounded-xl">
                <Navigation className="w-5 h-5 text-emerald-400 mx-auto mb-1 animate-bounce" />
                <span className="text-xs text-white font-semibold block">Interactive Location Grid</span>
                <span className="text-[10px] text-slate-400">Map displays vectors centered around sector coordinates</span>
              </div>
            </div>

            {/* Simulated Routing steps (Guidance) */}
            <div className="bg-slate-950 p-4 border border-slate-800 rounded-xl">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-2">
                Simulated Transit Guide
              </span>
              <p className="text-xs text-slate-300 leading-relaxed font-mono">
                {routeInfo || `Head toward nearest main road ➔ Turn right onto outer corridor road towards ${selectedHospital.area} ➔ Continue past prominent junctions ➔ Arrive at ${selectedHospital.name}.`}
              </p>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col justify-center items-center text-slate-500 text-sm">
            <MapPin className="w-8 h-8 text-slate-600 mb-2" />
            <span>Select a healthcare center to generate localized coordinates & driving directions</span>
          </div>
        )}
      </div>
    </div>
  );
}
