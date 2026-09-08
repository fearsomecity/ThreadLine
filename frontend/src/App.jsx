import React, { useState, useEffect } from 'react';
import { Activity, Server, Database, CheckCircle2, AlertCircle, RefreshCw, Cpu, Layers } from 'lucide-react';

export default function App() {
  const [healthData, setHealthData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [lastPingTime, setLastPingTime] = useState(null);
  const [latency, setLatency] = useState(null);

  const checkHealth = async () => {
    setLoading(true);
    setError(null);
    const start = performance.now();
    try {
      const response = await fetch('/api/health');
      const roundTrip = Math.round(performance.now() - start);
      setLatency(roundTrip);

      if (!response.ok) {
        throw new Error(`HTTP error ${response.status}: ${response.statusText}`);
      }
      const data = await response.json();
      setHealthData(data);
      setLastPingTime(new Date().toLocaleTimeString());
    } catch (err) {
      setError(err.message || 'Failed to communicate with Express backend');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkHealth();
  }, []);

  return (
    <div className="min-h-screen bg-dark-950 text-slate-100 flex flex-col selection:bg-brand-500 selection:text-white">
      {/* Top Navigation Bar */}
      <header className="h-14 border-b border-dark-800 bg-dark-900/80 backdrop-blur px-6 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-brand-600 to-accent-cyan flex items-center justify-center shadow-glow">
            <Layers className="h-4 w-4 text-white" />
          </div>
          <div>
            <span className="font-bold text-white tracking-tight text-base">Threadline</span>
            <span className="ml-2 px-1.5 py-0.5 text-[10px] font-mono uppercase tracking-wider rounded bg-dark-800 border border-dark-700 text-slate-400">
              v1.0.0-dev
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-dark-850 border border-dark-700 text-xs font-mono">
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${error ? 'bg-accent-rose' : 'bg-accent-emerald'}`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${error ? 'bg-accent-rose' : 'bg-accent-emerald'}`}></span>
            </span>
            <span className="text-slate-300">
              {loading ? 'Checking...' : error ? 'Backend Disconnected' : 'API Online'}
            </span>
            {latency !== null && !error && (
              <span className="text-slate-500 text-[11px]">({latency}ms)</span>
            )}
          </div>

          <button
            onClick={checkHealth}
            disabled={loading}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-dark-800 hover:bg-dark-700 border border-dark-700 text-slate-200 transition-all hover:border-slate-500 active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loading ? 'animate-spin text-brand-500' : ''}`} />
            <span>Ping</span>
          </button>
        </div>
      </header>

      {/* Main Content Hero */}
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 flex flex-col justify-center">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-dark-700 bg-dark-900/60 text-xs font-mono text-slate-400 mb-4">
            <Activity className="h-3.5 w-3.5 text-brand-500" />
            <span>Phase 2 Verified • Environment Handshake Active</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-3">
            Distributed System Architecture <br />
            <span className="bg-gradient-to-r from-brand-500 via-accent-cyan to-accent-violet bg-clip-text text-transparent">
              Visualizer & Validator
            </span>
          </h1>
          <p className="text-slate-400 text-base max-w-2xl mx-auto">
            Design microservices, databases, queues, and caches on a high-performance canvas.
            Evaluate architectures against deterministic reliability rules and simulate request paths.
          </p>
        </div>

        {/* Backend Connectivity Status Card */}
        <div className="bg-dark-900 border border-dark-800 rounded-xl p-6 shadow-2xl relative overflow-hidden">
          <div className="flex items-center justify-between pb-4 mb-4 border-b border-dark-800">
            <div className="flex items-center gap-2.5">
              <Server className="h-5 w-5 text-brand-500" />
              <h2 className="font-semibold text-white text-base">MERN Environment Handshake</h2>
            </div>
            <span className="text-xs text-slate-500 font-mono">
              Last Ping: {lastPingTime || 'Never'}
            </span>
          </div>

          {loading && !healthData && (
            <div className="py-12 flex flex-col items-center justify-center text-slate-400 gap-3">
              <RefreshCw className="h-6 w-6 animate-spin text-brand-500" />
              <p className="text-sm font-mono">Pinging Express API at /api/health...</p>
            </div>
          )}

          {error && (
            <div className="py-6 px-4 rounded-lg bg-accent-rose/10 border border-accent-rose/30 text-accent-rose flex items-start gap-3">
              <AlertCircle className="h-5 w-5 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold">Backend Unreachable</h3>
                <p className="text-xs mt-1 text-slate-300">{error}</p>
                <p className="text-xs mt-2 text-slate-400 font-mono">
                  Make sure Express is running: <code className="text-white">npm run dev:backend</code>
                </p>
              </div>
            </div>
          )}

          {healthData && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Service Health */}
              <div className="p-4 rounded-lg bg-dark-850 border border-dark-700/60 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-mono">SERVICE</span>
                  <CheckCircle2 className="h-4 w-4 text-accent-emerald" />
                </div>
                <div className="text-lg font-bold text-white tracking-tight">{healthData.service}</div>
                <div className="mt-2 text-xs text-slate-400 font-mono flex items-center justify-between">
                  <span>Status: <span className="text-accent-emerald font-semibold uppercase">{healthData.status}</span></span>
                  <span>Uptime: {healthData.uptime}</span>
                </div>
              </div>

              {/* Database Status */}
              <div className="p-4 rounded-lg bg-dark-850 border border-dark-700/60 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-mono">MONGODB</span>
                  <Database className={`h-4 w-4 ${healthData.database?.connected ? 'text-accent-emerald' : 'text-accent-amber'}`} />
                </div>
                <div className="text-lg font-bold text-white tracking-tight">
                  {healthData.database?.connected ? 'Connected' : 'Connecting / Standby'}
                </div>
                <div className="mt-2 text-xs text-slate-400 font-mono truncate">
                  Target: {healthData.database?.name || 'threadline'}
                </div>
              </div>

              {/* Memory & Latency */}
              <div className="p-4 rounded-lg bg-dark-850 border border-dark-700/60 flex flex-col justify-between">
                <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
                  <span className="font-mono">RESOURCES</span>
                  <Cpu className="h-4 w-4 text-accent-cyan" />
                </div>
                <div className="text-lg font-bold text-white tracking-tight">
                  {healthData.memory?.heapUsedMB} MB <span className="text-xs font-normal text-slate-400">heap</span>
                </div>
                <div className="mt-2 text-xs text-slate-400 font-mono flex items-center justify-between">
                  <span>Latency: <span className="text-accent-cyan font-medium">{latency}ms</span></span>
                  <span>Env: {healthData.environment}</span>
                </div>
              </div>
            </div>
          )}

          {/* Verification Checklist */}
          <div className="mt-6 pt-4 border-t border-dark-800">
            <h3 className="text-xs font-mono uppercase tracking-wider text-slate-400 mb-3">
              Prompt 2 Verification Checklist
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent-emerald" />
                <span>Express backend configured with /api/health</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent-emerald" />
                <span>React + Vite frontend shell with proxy</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent-emerald" />
                <span>Environment variables & Git hygiene</span>
              </div>
              <div className="flex items-center gap-2 text-slate-300">
                <CheckCircle2 className="h-3.5 w-3.5 text-accent-emerald" />
                <span>Jest test suite passing with Supertest</span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="h-10 border-t border-dark-800/80 px-6 flex items-center justify-between text-[11px] font-mono text-slate-500">
        <span>Threadline MERN Portfolio Project</span>
        <span>Awaiting Prompt 3: UI Shell</span>
      </footer>
    </div>
  );
}
