import React from "react";
import { motion } from "motion/react";
import { Activity, Sparkles } from "lucide-react";

interface DoctorAvatarProps {
  isTalking: boolean;
  isThinking: boolean;
}

export default function DoctorAvatar({ isTalking, isThinking }: DoctorAvatarProps) {
  return (
    <div className="relative flex flex-col items-center justify-center p-4">
      {/* Dynamic Background Pulse Rings */}
      {isTalking && (
        <>
          <motion.div
            className="absolute h-24 w-24 rounded-full bg-emerald-500/20"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute h-28 w-28 rounded-full bg-teal-500/10"
            animate={{ scale: [1, 1.6, 1] }}
            transition={{ repeat: Infinity, duration: 2, ease: "easeInOut", delay: 0.3 }}
          />
        </>
      )}

      {isThinking && (
        <motion.div
          className="absolute h-24 w-24 rounded-full border-2 border-dashed border-teal-400"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
        />
      )}

      {/* Main Avatar Body */}
      <div className="relative h-20 w-20 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-400 p-0.5 shadow-md flex items-center justify-center z-10">
        <div className="h-full w-full rounded-full bg-slate-900 flex items-center justify-center overflow-hidden relative">
          {/* Friendly Doctor Icon / Graphic */}
          <span className="text-4xl">🧑‍⚕️</span>

          {/* Glowing Indicators */}
          {isTalking && (
            <span className="absolute bottom-1 right-1 flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
          )}

          {isThinking && (
            <span className="absolute top-1 right-1 flex h-3 w-3">
              <span className="animate-bounce absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
            </span>
          )}
        </div>
      </div>

      {/* Helper Status text */}
      <div className="mt-3 flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-full border bg-slate-50 border-slate-200 text-slate-600 shadow-xs">
        {isTalking ? (
          <>
            <motion.div
              animate={{ height: [4, 12, 4], y: [0, -2, 0] }}
              transition={{ repeat: Infinity, duration: 0.6 }}
              className="w-1 bg-emerald-500 rounded-sm"
            />
            <motion.div
              animate={{ height: [8, 4, 8], y: [0, -1, 0] }}
              transition={{ repeat: Infinity, duration: 0.4 }}
              className="w-1 bg-emerald-500 rounded-sm"
            />
            <motion.div
              animate={{ height: [4, 14, 4], y: [0, -2, 0] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
              className="w-1 bg-emerald-500 rounded-sm"
            />
            <span>Speaking...</span>
          </>
        ) : isThinking ? (
          <>
            <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" />
            <span>Analyzing...</span>
          </>
        ) : (
          <>
            <Activity className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
            <span>Active Support</span>
          </>
        )}
      </div>
    </div>
  );
}
