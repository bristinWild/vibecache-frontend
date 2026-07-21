import React, { useState } from 'react';
import {
  Settings, 
  Terminal, 
  Cpu, 
  ShieldCheck, 
  Lock, 
  Bell, 
  User, 
  Database, 
  Save, 
  Info, 
  CheckCircle2, 
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { checkApiHealth } from '../lib/vibecacheApi';

interface SettingsProps {
  codexConnected: boolean;
  setCodexConnected: (connected: boolean) => void;
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function SettingsView({
  codexConnected,
  setCodexConnected,
  triggerToast
}: SettingsProps) {
  
  // Codex form state
  const [codexPort, setCodexPort] = useState('3030');
  const [codexKey, setCodexKey] = useState('••••••••••••••••••••••••••••••••');
  const [autoSync, setAutoSync] = useState(true);

  // MCP
  const [mcpExposeSource, setMcpExposeSource] = useState(true);
  const [mcpDeepAnalysis, setMcpDeepAnalysis] = useState(false);

  // Cliper
  const [crawlInterval, setCrawlInterval] = useState('30m');
  const [ignorePatterns, setIgnorePatterns] = useState('node_modules/, dist/, .git/, *.log');

  // Privacy
  const [filterEnvironment, setFilterEnvironment] = useState(true);
  const [filterAuthTokens, setFilterAuthTokens] = useState(true);

  // Behavior
  const [confirmBeforeRun, setConfirmBeforeRun] = useState(true);
  const [automaticDryRun, setAutomaticDryRun] = useState(true);

  // Notifications
  const [notifSuccess, setNotifSuccess] = useState(true);
  const [notifFailures, setNotifFailures] = useState(true);

  const handleSaveSettings = (section: string) => {
    triggerToast('Settings Saved', `Successfully updated preferences for ${section}.`, 'success');
  };

  const handleTestCodexConnection = async () => {
    triggerToast('Testing VibeCache API...', 'Pinging the local integration endpoint...', 'info');
    try {
      const health = await checkApiHealth();
      setCodexConnected(true);
      triggerToast('API connection succeeded', `${health.name} ${health.version} is healthy on the local VibeCache endpoint.`, 'success');
    } catch {
      setCodexConnected(false);
      triggerToast('API connection failed', 'Start the VibeCache API on port 3000 and try again.', 'warning');
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Page Header */}
      <div className="border-b border-neutral-200 pb-5 dark:border-neutral-800">
        <h1 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
          Workspace Settings
        </h1>
        <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
          Configure security scopes, local compiler connections, MCP telemetry servers, and telemetry crawl parameters.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        
        {/* Left Nav menu inside settings */}
        <div className="md:col-span-1 space-y-1 rounded-lg border border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-950 h-fit">
          <span className="text-[10px] font-mono font-bold text-neutral-400 uppercase tracking-wider block px-2.5 pb-2 border-b border-neutral-100 dark:border-neutral-900">
            Navigation Index
          </span>
          <a href="#codex" className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900 font-medium">
            <Terminal className="h-4 w-4 shrink-0 text-neutral-400" />
            <span>Codex Connection</span>
          </a>
          <a href="#mcp" className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900 font-medium">
            <Cpu className="h-4 w-4 shrink-0 text-neutral-400" />
            <span>MCP Config</span>
          </a>
          <a href="#cliper" className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900 font-medium">
            <Database className="h-4 w-4 shrink-0 text-neutral-400" />
            <span>Cliper Crawler</span>
          </a>
          <a href="#privacy" className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900 font-medium">
            <Lock className="h-4 w-4 shrink-0 text-neutral-400" />
            <span>Privacy Scopes</span>
          </a>
          <a href="#notifications" className="flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900 font-medium">
            <Bell className="h-4 w-4 shrink-0 text-neutral-400" />
            <span>Notification Rules</span>
          </a>
        </div>

        {/* Right Columns: Settings blocks */}
        <div className="md:col-span-2 space-y-6">
          
          {/* Section 1: Codex */}
          <div id="codex" className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 space-y-4">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5 dark:border-neutral-900">
              <h2 className="text-xs font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
                <Terminal className="h-4 w-4" /> Codex Compiler Connection
              </h2>
              <span className={`h-2 w-2 rounded-full ${codexConnected ? 'bg-emerald-500' : 'bg-neutral-400'}`} />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="settings-codex-port" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Local Daemon Port</label>
                <input 
                  id="settings-codex-port"
                  type="text" 
                  value={codexPort} 
                  onChange={(e) => setCodexPort(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100" 
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="settings-codex-key" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Authorization Key Token</label>
                <input 
                  id="settings-codex-key"
                  type="password" 
                  value={codexKey} 
                  onChange={(e) => setCodexKey(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100" 
                />
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <input 
                  id="auto-sync-toggle"
                  type="checkbox" 
                  checked={autoSync} 
                  onChange={(e) => setAutoSync(e.target.checked)}
                  className="rounded border-neutral-300 dark:border-neutral-800" 
                />
                <label htmlFor="auto-sync-toggle" className="text-xs text-neutral-700 dark:text-neutral-300">Automatically sync layout errors on workspace compile</label>
              </div>
            </div>

            <div className="flex justify-between items-center pt-2.5">
              <button
                type="button"
                onClick={handleTestCodexConnection}
                className="rounded bg-neutral-55 border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 hover:bg-neutral-100 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-850 cursor-pointer"
              >
                Ping Connection Link
              </button>

              <button
                type="button"
                onClick={() => handleSaveSettings('Codex connection')}
                className="rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Save Codex Port
              </button>
            </div>
          </div>

          {/* Section 2: MCP */}
          <div id="mcp" className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 dark:border-neutral-900">
              <h2 className="text-xs font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
                <Cpu className="h-4 w-4" /> Model Context Protocol (MCP) Configuration
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <input 
                  id="mcp-expose-toggle"
                  type="checkbox" 
                  checked={mcpExposeSource} 
                  onChange={(e) => setMcpExposeSource(e.target.checked)}
                  className="rounded border-neutral-300 mt-1" 
                />
                <div>
                  <label htmlFor="mcp-expose-toggle" className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Expose workspace tools to agents</label>
                  <span className="text-[11px] text-neutral-500 leading-normal block mt-0.5">Allows authorized external agents to list index files, query function exports, and search dependencies.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <input 
                  id="mcp-deep-toggle"
                  type="checkbox" 
                  checked={mcpDeepAnalysis} 
                  onChange={(e) => setMcpDeepAnalysis(e.target.checked)}
                  className="rounded border-neutral-300 mt-1" 
                />
                <div>
                  <label htmlFor="mcp-deep-toggle" className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Enable deep telemetry security analysis</label>
                  <span className="text-[11px] text-neutral-500 leading-normal block mt-0.5">Runs automated AST checks on imported modules to verify static sandbox compliance.</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => handleSaveSettings('MCP settings')}
                className="rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Save MCP Config
              </button>
            </div>
          </div>

          {/* Section 3: Cliper */}
          <div id="cliper" className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 dark:border-neutral-900">
              <h2 className="text-xs font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
                <Database className="h-4 w-4" /> Cliper Memory Sync Rules
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="cliper-interval-select" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Crawler indexing interval</label>
                <select 
                  id="cliper-interval-select"
                  value={crawlInterval} 
                  onChange={(e) => setCrawlInterval(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950"
                >
                  <option value="5m">Every 5 minutes</option>
                  <option value="15m">Every 15 minutes</option>
                  <option value="30m">Every 30 minutes</option>
                  <option value="1h">Every Hour</option>
                  <option value="manual">Manual crawl triggers only</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="cliper-ignore-input" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">File Crawler Ignore Patterns</label>
                <input 
                  id="cliper-ignore-input"
                  type="text" 
                  value={ignorePatterns} 
                  onChange={(e) => setIgnorePatterns(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs font-mono text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100" 
                />
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => handleSaveSettings('Cliper settings')}
                className="rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Save Crawler Rules
              </button>
            </div>
          </div>

          {/* Section 4: Privacy */}
          <div id="privacy" className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 dark:border-neutral-900">
              <h2 className="text-xs font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4" /> Data Filtering & Privacy Controls
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <input 
                  id="filter-env-toggle"
                  type="checkbox" 
                  checked={filterEnvironment} 
                  onChange={(e) => setFilterEnvironment(e.target.checked)}
                  className="rounded border-neutral-300 mt-1" 
                />
                <div>
                  <label htmlFor="filter-env-toggle" className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Filter `.env` environment files</label>
                  <span className="text-[11px] text-neutral-500 leading-normal block mt-0.5">Secrets, OAuth clients, and database passwords are redacted from telemetry briefs automatically.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <input 
                  id="filter-auth-toggle"
                  type="checkbox" 
                  checked={filterAuthTokens} 
                  onChange={(e) => setFilterAuthTokens(e.target.checked)}
                  className="rounded border-neutral-300 mt-1" 
                />
                <div>
                  <label htmlFor="filter-auth-toggle" className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Redact private Bearer/Auth headers</label>
                  <span className="text-[11px] text-neutral-500 leading-normal block mt-0.5">Scans output buffers and masks auth token patterns matching typical token formats.</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => handleSaveSettings('Privacy settings')}
                className="rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Save Privacy Rules
              </button>
            </div>
          </div>

          {/* Section 5: Default Capsule Behavior */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 dark:border-neutral-900">
              <h2 className="text-xs font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
                <Settings className="h-4 w-4" /> Capsule Execution Defaults
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <input 
                  id="confirm-run-toggle"
                  type="checkbox" 
                  checked={confirmBeforeRun} 
                  onChange={(e) => setConfirmBeforeRun(e.target.checked)}
                  className="rounded border-neutral-300 mt-1" 
                />
                <div>
                  <label htmlFor="confirm-run-toggle" className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Require execution dialog confirmation</label>
                  <span className="text-[11px] text-neutral-500 leading-normal block mt-0.5">Always prompt with wave steps before applying write-operations inside file directories.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <input 
                  id="dryrun-toggle"
                  type="checkbox" 
                  checked={automaticDryRun} 
                  onChange={(e) => setAutomaticDryRun(e.target.checked)}
                  className="rounded border-neutral-300 mt-1" 
                />
                <div>
                  <label htmlFor="dryrun-toggle" className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Always generate automatic Dry-Runs</label>
                  <span className="text-[11px] text-neutral-500 leading-normal block mt-0.5">Computes complete file modifications checklist in planning mode before executing.</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => handleSaveSettings('Execution behavior')}
                className="rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Save Defaults
              </button>
            </div>
          </div>

          {/* Section 6: Notifications */}
          <div id="notifications" className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 space-y-4">
            <div className="border-b border-neutral-100 pb-2.5 dark:border-neutral-900">
              <h2 className="text-xs font-bold uppercase font-mono tracking-wider text-neutral-400 flex items-center gap-1.5">
                <Bell className="h-4 w-4" /> Notifications Preferences
              </h2>
            </div>

            <div className="space-y-3">
              <div className="flex items-start gap-2.5">
                <input 
                  id="notif-success-toggle"
                  type="checkbox" 
                  checked={notifSuccess} 
                  onChange={(e) => setNotifSuccess(e.target.checked)}
                  className="rounded border-neutral-300 mt-1" 
                />
                <div>
                  <label htmlFor="notif-success-toggle" className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Successful integrations audio/visual cues</label>
                  <span className="text-[11px] text-neutral-500 leading-normal block mt-0.5">Deliver browser notification and sound chime when execution steps complete successfully.</span>
                </div>
              </div>

              <div className="flex items-start gap-2.5">
                <input 
                  id="notif-fail-toggle"
                  type="checkbox" 
                  checked={notifFailures} 
                  onChange={(e) => setNotifFailures(e.target.checked)}
                  className="rounded border-neutral-300 mt-1" 
                />
                <div>
                  <label htmlFor="notif-fail-toggle" className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Failure warnings trigger alerts</label>
                  <span className="text-[11px] text-neutral-500 leading-normal block mt-0.5">Immediately flag any telemetry error or verification checklist breaks.</span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => handleSaveSettings('Notification preferences')}
                className="rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Save Preferences
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
