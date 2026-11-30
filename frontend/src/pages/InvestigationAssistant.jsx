import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Send, 
  Sparkles, 
  Terminal, 
  Crosshair, 
  Server, 
  CheckCircle2, 
  Compass, 
  Radio 
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';
import { askInvestigationApi } from '../services/api';

export default function InvestigationAssistant() {
  const { events, cameras, backendConnected } = useForensic();

  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Tactical Forensic AI Telemetry Link initialized. I have indexed verified timeline milestones across CAM-01, CAM-02, and CAM-03. You can interrogate entity trajectories, chronological sequences, or camera coverage zones.',
      citedEvents: [],
      engine: 'Radar Init'
    }
  ]);
  const [isSearching, setIsSearching] = useState(false);

  const sampleQueries = [
    "What is the chronological sequence of detected events?",
    "Who appeared in the lobby entrance near the turnstile?",
    "Which camera recorded a person near the office door?",
    "Show movements for PERSON-01 across all cameras"
  ];

  // Client-side rule-based fallback
  const executeLocalQuery = (query) => {
    const q = query.toLowerCase();
    let reply = "";
    let cited = [];

    if (q.includes("sequence") || q.includes("chronological") || q.includes("timeline")) {
      const sorted = [...events].sort((a, b) => new Date(a.correctedTime) - new Date(b.correctedTime));
      reply = `According to verified reconciled wall-clock timestamps, the chronological sequence of events is:\n\n` +
        sorted.map((e, i) => `${i + 1}. [${e.correctedTime.split('T')[1]}] ${e.entityId} was recorded by ${e.camera} (${e.zone}) performing '${e.type}' (Lock-on: ${(e.confidence * 100).toFixed(0)}%).`).join('\n\n');
      cited = sorted;
    } else if (q.includes("lobby") || q.includes("entrance") || q.includes("turnstile")) {
      const match = events.filter(e => e.camera === 'CAM-01' || e.zone.toLowerCase().includes('lobby') || e.zone.toLowerCase().includes('turnstile'));
      if (match.length > 0) {
        reply = `Camera CAM-01 (Main Lobby Entrance) recorded ${match.length} events:\n\n` +
          match.map(e => `• At ${e.correctedTime.split('T')[1]}, ${e.entityId} was acquired at ${e.zone} (${(e.confidence * 100).toFixed(0)}% lock).`).join('\n');
        cited = match;
      } else {
        reply = "No target detections or events are recorded in the lobby entrance area within the uploaded footage.";
      }
    } else if (q.includes("door") || q.includes("office") || q.includes("corridor")) {
      const match = events.filter(e => e.zone.toLowerCase().includes('door') || e.zone.toLowerCase().includes('office') || e.camera === 'CAM-02');
      if (match.length > 0) {
        reply = `Camera CAM-02 (Corridor 2F Central) recorded an event near the door:\n\n` +
          match.map(e => `• At reconciled time ${e.correctedTime.split('T')[1]} (Nominal OSD: ${e.recordedTime.split('T')[1]}), ${e.entityId} was logged performing '${e.type}' in ${e.zone}.`).join('\n');
        cited = match;
      } else {
        reply = "No events near doors or office entries were identified in the reconciled dataset.";
      }
    } else if (q.includes("person-01") || q.includes("person 1")) {
      const match = events.filter(e => e.entityId === 'PERSON-01');
      reply = `Flight trajectory for PERSON-01 across reconciled surveillance nodes:\n\n` +
        match.map((e, idx) => `Stage ${idx + 1}: ${e.camera} (${e.zone}) at ${e.correctedTime.split('T')[1]} -> '${e.type}'`).join('\n');
      cited = match;
    } else {
      reply = "The current reconciled surveillance timeline does not contain verified forensic evidence to answer this query. All answers strictly cite stored camera detections without extrapolation.";
    }

    return { reply, cited, engine: "local_rule_engine" };
  };

  const handleSend = async (textToSend) => {
    const query = textToSend || inputQuery;
    if (!query.trim()) return;

    const userMessage = { role: 'user', text: query };
    setMessages(prev => [...prev, userMessage]);
    setInputQuery('');
    setIsSearching(true);

    try {
      if (backendConnected) {
        const res = await askInvestigationApi(query);
        const mappedCited = (res.cited_events || []).map(e => ({
          id: e.id,
          entityId: e.entity_id,
          camera: e.camera,
          recordedTime: e.recorded_time,
          correctedTime: e.corrected_time,
          type: e.type,
          confidence: e.confidence,
          zone: e.zone,
          sourceVideo: e.source_video
        }));

        setMessages(prev => [...prev, {
          role: 'assistant',
          text: res.reply,
          citedEvents: mappedCited,
          engine: res.engine_used
        }]);
      } else {
        const localRes = executeLocalQuery(query);
        setMessages(prev => [...prev, {
          role: 'assistant',
          text: localRes.reply,
          citedEvents: localRes.cited,
          engine: 'client_fallback'
        }]);
      }
    } catch (err) {
      console.warn("Backend query failed, falling back to local query engine:", err);
      const fallback = executeLocalQuery(query);
      setMessages(prev => [...prev, {
        role: 'assistant',
        text: fallback.reply,
        citedEvents: fallback.cited,
        engine: 'client_fallback'
      }]);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="pb-3 border-b border-white/[0.07] flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00f5d4] shadow-[0_0_8px_#00f5d4] animate-pulse"></span>
            <h1 className="text-2xl font-black tracking-tight text-white font-mono flex items-center space-x-2">
              <span>TACTICAL INVESTIGATION ASSISTANT // RADAR INTERROGATE</span>
            </h1>
          </div>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Grounded temporal query assistant citing verified multi-camera detections &bull; Zero synthetic hallucinations
          </p>
        </div>
      </div>

      {/* Non-Hallucination Guardrail Badge */}
      <div className="p-3.5 bg-[#090d15] border border-white/[0.08] rounded-2xl flex items-center justify-between text-xs font-mono text-slate-300 shadow-hud-card">
        <div className="flex items-center space-x-2.5">
          <Terminal className="w-4 h-4 text-[#00f5d4]" />
          <span>Strict Anti-Hallucination Policy: Responses cite stored timeline detections only. If unobserved, AI states 'no evidence'.</span>
        </div>
        <span className="text-[10px] text-[#00f5d4] bg-[#00f5d4]/10 px-3 py-1 rounded-full border border-[#00f5d4]/30 flex items-center space-x-1.5 font-bold">
          <Server className="w-3 h-3" />
          <span>{backendConnected ? 'FASTAPI BACKEND GROUNDED' : 'LOCAL ENGINE'}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chat Window */}
        <div className="lg:col-span-8 relative bg-[#090d15] border border-white/[0.08] rounded-2xl flex flex-col h-[600px] overflow-hidden shadow-hud-card">
          <div className="hud-corner-tl"></div>
          <div className="hud-corner-tr"></div>
          <div className="hud-corner-bl"></div>
          <div className="hud-corner-br"></div>

          {/* Chat Messages Log */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 font-mono text-xs">
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[85%] rounded-2xl p-4.5 ${
                  m.role === 'user' 
                    ? 'bg-[#00f5d4] text-slate-950 font-bold shadow-[0_0_20px_rgba(0,245,212,0.2)]' 
                    : 'bg-[#0c121e] border border-white/[0.07] text-slate-200'
                }`}>
                  <div className="text-[9px] text-slate-400 mb-1 flex items-center justify-between uppercase font-bold tracking-wider">
                    {m.role === 'user' ? (
                      <span>Investigator</span>
                    ) : (
                      <span className="text-[#00f5d4] flex items-center space-x-1">
                        <Crosshair className="w-3 h-3" />
                        <span>ChronoVision Radar Core</span>
                      </span>
                    )}
                    {m.engine && (
                      <span className="text-[9px] text-slate-500 font-mono lowercase">
                        [{m.engine}]
                      </span>
                    )}
                  </div>
                  <div className="whitespace-pre-line leading-relaxed font-sans text-sm">
                    {m.text}
                  </div>

                  {/* Cited Forensic Evidence */}
                  {m.citedEvents && m.citedEvents.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-white/[0.08] space-y-1.5 font-mono text-[11px]">
                      <div className="text-[#00f5d4] font-bold text-[9px] uppercase tracking-wider">DIRECT SENSOR CITATIONS:</div>
                      {m.citedEvents.map((c) => (
                        <div key={c.id} className="p-1.5 rounded-lg bg-[#070a10] border border-white/[0.06] text-slate-300 flex justify-between">
                          <span>{c.id} &bull; {c.camera} ({c.zone})</span>
                          <span className="text-[#00f5d4] font-bold">{c.correctedTime.split('T')[1]} ({Math.round(c.confidence * 100)}% LOCK)</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isSearching && (
              <div className="flex items-center space-x-2 text-slate-400 text-xs font-mono">
                <div className="w-3 h-3 border-2 border-[#00f5d4] border-t-transparent rounded-full animate-spin"></div>
                <span>Scanning sensor telemetry indices...</span>
              </div>
            )}
          </div>

          {/* Chat Input Bar */}
          <div className="p-3.5 bg-[#070a10] border-t border-white/[0.08] flex items-center space-x-2">
            <input 
              type="text" 
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Query entity trajectories, timestamps, or sensor coverage..."
              className="flex-1 px-4 py-2.5 bg-[#0c121d] border border-white/[0.1] rounded-xl text-xs text-white placeholder-slate-500 focus:border-[#00f5d4] outline-none font-mono"
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputQuery.trim()}
              className="px-4 py-2.5 bg-[#00f5d4] hover:bg-[#00f5d4]/90 disabled:opacity-40 text-slate-950 font-bold font-mono rounded-xl text-xs transition-all flex items-center space-x-1 shadow-[0_0_15px_rgba(0,245,212,0.25)]"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Pre-set Prompts */}
        <div className="lg:col-span-4 space-y-4">
          <div className="relative bg-[#090d15] border border-white/[0.08] rounded-2xl p-5 space-y-3 shadow-hud-card overflow-hidden">
            <div className="hud-corner-tl"></div>
            <div className="hud-corner-tr"></div>
            <div className="hud-corner-bl"></div>
            <div className="hud-corner-br"></div>

            <h3 className="text-xs font-bold text-white uppercase tracking-widest font-mono flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-[#00f5d4]" />
              <span>Recommended Telemetry Queries</span>
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              Click any tactical query below to interrogate the timeline:
            </p>

            <div className="space-y-2 pt-2">
              {sampleQueries.map((query, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(query)}
                  className="w-full text-left p-3 rounded-xl bg-[#0c121e] border border-white/[0.06] hover:border-[#00f5d4]/50 hover:bg-[#101826] text-xs text-slate-300 font-mono transition-all flex items-start space-x-2"
                >
                  <span className="text-[#00f5d4] font-bold">&gt;</span>
                  <span>{query}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
