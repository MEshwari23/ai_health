import React, { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Send, 
  Mic, 
  Volume2, 
  VolumeX, 
  Languages, 
  AlertOctagon, 
  ShieldAlert, 
  HelpCircle,
  Clock,
  Sparkles
} from "lucide-react";
import DoctorAvatar from "./DoctorAvatar";
import { Message } from "../types";

// Available languages in Swasthya Setu
const LANGUAGES = [
  { code: "en", name: "English", native: "English" },
  { code: "hi", name: "Hindi", native: "हिन्दी" },
  { code: "bn", name: "Bengali", native: "বাংলা" },
  { code: "kn", name: "Kannada", native: "ಕನ್ನಡ" },
  { code: "ta", name: "Tamil", native: "தமிழ்" },
  { code: "te", name: "Telugu", native: "ತೆಲುಗು" }
];

const PRESETS = [
  { text: "I have sudden chest pain and feel breathless", label: "Chest Pain (Emergency)", risk: "CRITICAL" },
  { text: "My child has a high fever and is vomiting", label: "Child Fever", risk: "MODERATE" },
  { text: "What are some safe home care tips for mild cold and cough?", label: "Mild Cough & Cold", risk: "LOW" },
  { text: "पेट में तेज़ दर्द है और चक्कर आ रहे हैं", label: "Stomach Ache (Hindi)", risk: "MODERATE" }
];

export default function ChatAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Namaste! I am Swasthya Setu AI, your safety-first digital health assistant. Please describe your symptoms or wellness queries in any language (English, हिन्दी, etc.). How can I help you feel better today?",
      timestamp: new Date(),
      risk_level: "LOW",
      confidence: 95
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [language, setLanguage] = useState("en");
  const [speechEnabled, setSpeechEnabled] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isThinking, setIsThinking] = useState(false);
  const [isTalking, setIsTalking] = useState(false);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const recognitionRef = useRef<any>(null);

  // Initialize Speech Recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      const rec = new SpeechRecognition();
      rec.continuous = false;
      rec.interimResults = false;
      rec.maxAlternatives = 1;

      rec.onstart = () => {
        setIsListening(true);
      };

      rec.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript) {
          setUserInput(transcript);
        }
      };

      rec.onerror = (err: any) => {
        console.error("Speech Recognition Error", err);
        setIsListening(false);
      };

      rec.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = rec;
    }
  }, []);

  // Sync scroll on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  // Handle Speech Recognition Toggle
  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert("Voice recognition is not fully supported in this browser. Please use Google Chrome or Safari.");
      return;
    }

    if (isListening) {
      recognitionRef.current.stop();
    } else {
      // Set lang dynamically
      recognitionRef.current.lang = language === "hi" ? "hi-IN" : "en-IN";
      try {
        recognitionRef.current.start();
      } catch (e) {
        console.warn("Speech recognition already running", e);
      }
    }
  };

  // Speak text out loud using Web Speech API
  const speakResponse = (text: string, langCode: string) => {
    if (!window.speechSynthesis) return;

    // Cancel existing speech
    window.speechSynthesis.cancel();

    // Clean up markdown markers for speech synthesis
    const cleanText = text
      .replace(/\*+/g, "")
      .replace(/#+/g, "")
      .replace(/-\s+/g, "")
      .trim();

    const utterance = new SpeechSynthesisUtterance(cleanText);
    const voices = window.speechSynthesis.getVoices();

    let selectedVoice = null;
    if (langCode === "hi" || /[\u0900-\u097F]/.test(cleanText)) {
      selectedVoice =
        voices.find(v => v.lang === "hi-IN" && v.name.toLowerCase().includes("female")) ||
        voices.find(v => v.lang === "hi-IN") ||
        voices.find(v => v.lang.includes("hi"));
      utterance.lang = "hi-IN";
    } else {
      selectedVoice =
        voices.find(v => v.lang === "en-IN" && v.name.toLowerCase().includes("female")) ||
        voices.find(v => v.lang === "en-IN") ||
        voices.find(v => v.lang.includes("en"));
      utterance.lang = "en-IN";
    }

    if (selectedVoice) {
      utterance.voice = selectedVoice;
    }

    utterance.rate = 0.95;
    utterance.onstart = () => setIsTalking(true);
    utterance.onend = () => setIsTalking(false);
    utterance.onerror = () => setIsTalking(false);

    window.speechSynthesis.speak(utterance);
  };

  // Stop any active speech
  const stopSpeaking = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsTalking(false);
  };

  // Toggle vocal feedback setting
  const toggleSpeechSetting = () => {
    const nextVal = !speechEnabled;
    setSpeechEnabled(nextVal);
    if (!nextVal) {
      stopSpeaking();
    } else {
      // Speak the last assistant message if available
      const lastAssistantMsg = [...messages].reverse().find(m => m.role === "assistant");
      if (lastAssistantMsg) {
        speakResponse(lastAssistantMsg.text, language);
      }
    }
  };

  // Submit query
  const handleSendMessage = async (textToSend?: string) => {
    const query = textToSend || userInput;
    if (!query.trim()) return;

    // Clear input
    if (!textToSend) {
      setUserInput("");
    }

    stopSpeaking();

    // Append User Message
    const userMsgId = "user-" + Date.now();
    const newUserMsg: Message = {
      id: userMsgId,
      role: "user",
      text: query,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMsg]);
    setIsThinking(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query, language })
      });

      if (!res.ok) {
        throw new Error("Server error");
      }

      const data = await res.json();

      const assistantMsg: Message = {
        id: "ai-" + Date.now(),
        role: "assistant",
        text: data.message,
        timestamp: new Date(),
        risk_level: data.risk_level,
        confidence: data.confidence,
        is_emergency: data.is_emergency
      };

      setMessages(prev => [...prev, assistantMsg]);
      setIsThinking(false);

      // Trigger automatic Speech if active
      if (speechEnabled) {
        speakResponse(data.message, language);
      }

    } catch (err) {
      console.error(err);
      setIsThinking(false);

      const errorMsg: Message = {
        id: "ai-err-" + Date.now(),
        role: "assistant",
        text: "I am having trouble reaching the main clinical server. Please verify your connection. In case of an emergency, please call 108 or proceed immediately to the nearest hospital.",
        timestamp: new Date(),
        risk_level: "CRITICAL",
        is_emergency: true
      };

      setMessages(prev => [...prev, errorMsg]);
    }
  };

  return (
    <div className="flex flex-col h-[650px] bg-slate-900 rounded-2xl border border-slate-800 shadow-xl overflow-hidden relative" id="chat-panel">
      {/* Upper Panel: Doctor Avatar Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 z-10">
        <div className="flex items-center gap-4">
          <DoctorAvatar isTalking={isTalking} isThinking={isThinking} />
          <div>
            <h3 className="text-lg font-semibold text-white tracking-tight">Swasthya Setu AI</h3>
            <p className="text-xs text-slate-400">Virtual Medical Assistant</p>
          </div>
        </div>

        {/* Configuration Toolbar */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-700 rounded-lg px-2.5 py-1 text-slate-300">
            <Languages className="w-4 h-4 text-emerald-400" />
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="bg-transparent text-xs text-white border-none focus:outline-none cursor-pointer"
            >
              {LANGUAGES.map(lang => (
                <option key={lang.code} value={lang.code} className="bg-slate-900 text-white">
                  {lang.native}
                </option>
              ))}
            </select>
          </div>

          {/* Voice Output Toggle */}
          <button
            onClick={toggleSpeechSetting}
            className={`p-2 rounded-lg border transition-all ${
              speechEnabled 
                ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" 
                : "bg-slate-900 border-slate-700 text-slate-400 hover:text-slate-300"
            }`}
            title={speechEnabled ? "Voice Output Active (Click to Mute)" : "Vocalize Answers"}
          >
            {speechEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Message Log / Conversation area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-900 to-slate-950">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div 
                className={`max-w-[85%] rounded-2xl px-4 py-3 shadow-md border ${
                  msg.role === "user"
                    ? "bg-emerald-600 border-emerald-500 text-white rounded-br-none"
                    : "bg-slate-900 border-slate-800 text-slate-100 rounded-bl-none"
                }`}
              >
                {/* Meta details if Assistant */}
                {msg.role === "assistant" && (msg.risk_level || msg.confidence !== undefined) && (
                  <div className="flex flex-wrap items-center gap-2 mb-2 pb-2 border-b border-slate-800/60">
                    {/* Risk Badge */}
                    {msg.risk_level && (
                      <span className={`inline-flex items-center gap-1 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                        msg.risk_level === "CRITICAL"
                          ? "bg-red-500/10 border-red-500/30 text-red-400"
                          : msg.risk_level === "MODERATE"
                          ? "bg-amber-500/10 border-amber-500/30 text-amber-400"
                          : "bg-emerald-500/10 border-emerald-500/30 text-emerald-400"
                      }`}>
                        <ShieldAlert className="w-3 h-3" />
                        {msg.risk_level} Risk
                      </span>
                    )}

                    {/* Confidence Indicator */}
                    {msg.confidence !== undefined && (
                      <div className="flex items-center gap-1.5 text-[10px] font-semibold text-slate-400">
                        <Sparkles className="w-3 h-3 text-emerald-400 animate-pulse" />
                        <span>Confidence: {msg.confidence}%</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Message text */}
                <div className="text-sm leading-relaxed whitespace-pre-line">
                  {msg.text}
                </div>

                {/* Specific Emergency Overrides */}
                {msg.is_emergency && (
                  <div className="mt-3 bg-red-500/10 border border-red-500/20 rounded-xl p-3 text-red-200 text-xs flex gap-2.5 items-start">
                    <AlertOctagon className="w-4 h-4 text-red-500 shrink-0 mt-0.5" />
                    <div>
                      <p className="font-bold text-red-400">Emergency Caution:</p>
                      <p className="mt-1">
                        Critical emergency symptoms identified. Please do not delay. Call National Medical Emergency 108 or National Emergency 112 immediately.
                      </p>
                    </div>
                  </div>
                )}

                {/* Timestamp */}
                <div className="mt-1.5 flex justify-end items-center text-[9px] text-slate-400/80 gap-1">
                  <Clock className="w-2.5 h-2.5" />
                  <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Thinking Indicator */}
        {isThinking && (
          <div className="flex justify-start">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-bl-none px-4 py-3 shadow-md max-w-[85%]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Suggestion Prompts / Presets */}
      <div className="px-6 py-2.5 bg-slate-950 border-t border-slate-800/60 overflow-x-auto whitespace-nowrap flex gap-2 scrollbar-none">
        {PRESETS.map((preset, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(preset.text)}
            className="inline-flex items-center gap-1 text-xs border border-slate-700 hover:border-emerald-500 hover:bg-emerald-500/5 text-slate-300 hover:text-emerald-400 px-3 py-1.5 rounded-full transition-all cursor-pointer select-none"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            <span>{preset.label}</span>
          </button>
        ))}
      </div>

      {/* Message Input Panel */}
      <div className="p-4 bg-slate-950 border-t border-slate-800 flex gap-2 items-center">
        {/* Voice Dictation (STT) */}
        <button
          onClick={toggleListening}
          className={`p-3 rounded-xl transition-all cursor-pointer ${
            isListening 
              ? "bg-red-500 text-white animate-pulse" 
              : "bg-slate-900 border border-slate-700 text-slate-300 hover:bg-slate-800"
          }`}
          title="Speak your query (Speech to Text)"
        >
          <Mic className="w-5 h-5" />
        </button>

        {/* Main Text Input */}
        <input
          type="text"
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder="Describe your query or symptoms here..."
          className="flex-1 bg-slate-900 text-white border border-slate-700 rounded-xl px-4 py-3 text-sm placeholder:text-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
        />

        {/* Send Button */}
        <button
          onClick={() => handleSendMessage()}
          disabled={!userInput.trim()}
          className="p-3 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl disabled:bg-slate-800 disabled:text-slate-600 transition-colors cursor-pointer"
        >
          <Send className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
