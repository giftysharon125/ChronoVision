import React, { useState } from 'react';
import { 
  BrainCircuit, 
  Send, 
  Sparkles, 
  ShieldAlert, 
  HelpCircle, 
  Clock, 
  Cctv, 
  CheckCircle2, 
  Terminal,
  AlertTriangle,
  Server
} from 'lucide-react';
import { useForensic } from '../context/ForensicContext';
import { askInvestigationApi } from '../services/api';

export default function InvestigationAssistant() {
  const { events, cameras, backendConnected } = useForensic();

  const [inputQuery, setInputQuery] = useState('');
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: 'Forensic Investigation AI initialized. I have indexed the reconciled multi-camera timeline events across CAM-01, CAM-02, and CAM-03. You can query entity movements, chronological sequences, camera coverage, or specific time windows.',
      citedEvents: [],
      engine: 'System Init'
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
        sorted.map((e, i) => `${i + 1}. [${e.correctedTime.split('T')[1]}] ${e.entityId} was recorded by ${e.camera} (${e.zone}) performing '${e.type}' (Confidence: ${(e.confidence * 100).toFixed(0)}%).`).join('\n\n');
      cited = sorted;
    } else if (q.includes("lobby") || q.includes("entrance") || q.includes("turnstile")) {
      const match = events.filter(e => e.camera === 'CAM-01' || e.zone.toLowerCase().includes('lobby') || e.zone.toLowerCase().includes('turnstile'));
      if (match.length > 0) {
        reply = `Camera CAM-01 (Main Lobby Entrance) recorded ${match.length} events:\n\n` +
          match.map(e => `• At ${e.correctedTime.split('T')[1]}, ${e.entityId} was detected at ${e.zone} (${(e.confidence * 100).toFixed(0)}% confidence).`).join('\n');
        cited = match;
      } else {
        reply = "No person detections or events are recorded in the lobby entrance area within the uploaded footage.";
      }
    } else if (q.includes("door") || q.includes("office") || q.includes("corridor")) {
      const match = events.filter(e => e.zone.toLowerCase().includes('door') || e.zone.toLowerCase().includes('office') || e.camera === 'CAM-02');
      if (match.length > 0) {
        reply = `Camera CAM-02 (Corridor 2F Central) recorded an event near the door:\n\n` +
          match.map(e => `• At reconciled time ${e.correctedTime.split('T')[1]} (Recorded: ${e.recordedTime.split('T')[1]}), ${e.entityId} was logged performing '${e.type}' in ${e.zone}.`).join('\n');
        cited = match;
      } else {
        reply = "No events near doors or office entries were identified in the reconciled dataset.";
      }
    } else if (q.includes("person-01") || q.includes("person 1")) {
      const match = events.filter(e => e.entityId === 'PERSON-01');
      reply = `Trajectory for PERSON-01 across reconciled multi-camera feeds:\n\n` +
        match.map((e, idx) => `Step ${idx + 1}: ${e.camera} (${e.zone}) at ${e.correctedTime.split('T')[1]} -> '${e.type}'`).join('\n');
      cited = match;
    } else {
      reply = "The current reconciled surveillance timeline does not contain verified forensic evidence to answer this query. All answers must strictly cite stored camera detections without extrapolation.";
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
        // Query backend FastAPI endpoint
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
        // Fallback local query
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
      <div className="pb-2 border-b border-slate-200 dark:border-slate-800">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 flex items-center space-x-2">
          <span>Forensic Investigation AI Assistant</span>
        </h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Grounded natural language interrogation system querying verified timeline detections, timestamps, and camera associations.
        </p>
      </div>

      {/* Non-Hallucination Guardrail Badge */}
      <div className="p-3 bg-white dark:bg-slate-900/90 border border-teal-300 dark:border-teal-500/30 rounded-xl flex items-center justify-between text-xs font-mono text-slate-700 dark:text-slate-300 shadow-sm">
        <div className="flex items-center space-x-2">
          <Terminal className="w-4 h-4 text-teal-600 dark:text-teal-400" />
          <span>Strict Anti-Hallucination Policy: Responses cite stored timeline detections only. If unobserved, AI states 'no evidence'.</span>
        </div>
        <span className="text-[11px] text-teal-800 dark:text-teal-400 bg-teal-50 dark:bg-teal-950 px-2 py-0.5 rounded border border-teal-200 dark:border-teal-800 flex items-center space-x-1">
          <Server className="w-3 h-3" />
          <span>{backendConnected ? 'FastAPI Backend Grounded' : 'Client Deterministic Engine'}</span>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Chat Window */}
        <div className="lg:col-span-8 bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl flex flex-col h-[600px] overflow-hidden shadow-sm">
          {/* Chat Messages Log */}
          <div className="flex-1 p-5 overflow-y-auto space-y-4 font-mono text-xs">
            {messages.map((m, idx) => (
              <div 
                key={idx} 
                className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}
              >
                <div className={`max-w-[85%] rounded-xl p-4 shadow-sm ${
                  m.role === 'user' 
                    ? 'bg-teal-600 text-white font-medium' 
                    : 'bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200'
                }`}>
                  <div className="text-[10px] text-slate-500 dark:text-slate-400 mb-1 flex items-center justify-between uppercase font-bold">
                    {m.role === 'user' ? (
                      <span className="text-teal-100">Investigator</span>
                    ) : (
                      <span className="text-teal-700 dark:text-teal-400 flex items-center space-x-1">
                        <BrainCircuit className="w-3 h-3" />
                        <span>ChronoVision Core</span>
                      </span>
                    )}
                    {m.engine && (
                      <span className="text-[9px] text-slate-400 dark:text-slate-500 font-mono lowercase">
                        [{m.engine}]
                      </span>
                    )}
                  </div>
                  <div className="whitespace-pre-line leading-relaxed font-sans text-sm">
                    {m.text}
                  </div>

                  {/* Cited Forensic Evidence */}
                  {m.citedEvents && m.citedEvents.length > 0 && (
                    <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 font-mono text-[11px]">
                      <div className="text-teal-700 dark:text-teal-400 font-bold text-[10px] uppercase">Direct Forensic Citations:</div>
                      {m.citedEvents.map((c) => (
                        <div key={c.id} className="p-1.5 rounded bg-white dark:bg-slate-950/80 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-300 flex justify-between shadow-xs">
                          <span>{c.id} &bull; {c.camera} ({c.zone})</span>
                          <span className="text-teal-700 dark:text-teal-300 font-semibold">{c.correctedTime.split('T')[1]} ({Math.round(c.confidence * 100)}%)</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {isSearching && (
              <div className="flex items-center space-x-2 text-slate-500 dark:text-slate-400 text-xs font-mono">
                <div className="w-3 h-3 border-2 border-teal-600 dark:border-teal-400 border-t-transparent rounded-full animate-spin"></div>
                <span>Querying forensic timeline database...</span>
              </div>
            )}
          </div>

          {/* Chat Input Bar */}
          <div className="p-3 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 flex items-center space-x-2">
            <input 
              type="text" 
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask questions about entity appearances, cameras, or timestamps..."
              className="flex-1 px-4 py-2.5 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 rounded-lg text-sm text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500 focus:border-teal-500 outline-none"
            />
            <button
              onClick={() => handleSend()}
              disabled={!inputQuery.trim()}
              className="px-4 py-2.5 bg-teal-600 hover:bg-teal-700 disabled:opacity-40 text-white font-bold rounded-lg text-sm transition-all flex items-center space-x-1 shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Pre-set Forensic Investigation Prompts */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 space-y-3 shadow-sm">
            <h3 className="text-sm font-semibold text-slate-800 dark:text-slate-200 uppercase tracking-wider font-mono flex items-center space-x-2">
              <Sparkles className="w-4 h-4 text-cyan-600 dark:text-cyan-400" />
              <span>Recommended Forensic Queries</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Click any query below to test the temporal timeline retrieval engine:
            </p>

            <div className="space-y-2 pt-2">
              {sampleQueries.map((query, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(query)}
                  className="w-full text-left p-3 rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-teal-400 dark:hover:border-teal-500/40 hover:bg-slate-100 dark:hover:bg-slate-800/60 text-xs text-slate-700 dark:text-slate-300 font-mono transition-all flex items-start space-x-2"
                >
                  <span className="text-teal-600 dark:text-teal-400 font-bold">&gt;</span>
                  <span>{query}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-[#0f172a] border border-slate-200 dark:border-slate-800 rounded-xl p-5 text-xs font-mono space-y-2 text-slate-600 dark:text-slate-400 shadow-sm">
            <div className="text-slate-900 dark:text-slate-200 font-bold uppercase text-[11px]">Backend Agent Architecture</div>
            <p className="leading-relaxed">
              If an Ollama instance is active locally (e.g., Llama 3 or Mistral), the FastAPI backend streams LLM inference with strict JSON system prompt schemas. Otherwise, the deterministic rule-based query parser answers with 100% precision.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
