import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  Layers, 
  Copy, 
  ExternalLink, 
  AlertOctagon, 
  GitBranch, 
  FileCheck2, 
  X, 
  BookOpen, 
  CheckCircle2, 
  Clock, 
  Activity, 
  Play, 
  HelpCircle,
  Eye,
  Settings,
  Flame
} from 'lucide-react';
import { Capsule } from '../types';

interface CapsuleDetailProps {
  capsule: Capsule | null;
  onClose: () => void;
  codexConnected: boolean;
  onOpenUseModal: (capsule: Capsule) => void;
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function CapsuleDetail({
  capsule,
  onClose,
  codexConnected,
  onOpenUseModal,
  triggerToast
}: CapsuleDetailProps) {
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'waves' | 'security' | 'changelog'>('overview');

  if (!capsule) return null;

  const handleCopyPrompt = () => {
    const promptText = `Use VibeCache to apply the ${capsule.name} capsule to this project.`;
    navigator.clipboard.writeText(promptText);
    triggerToast('Prompt copied to clipboard', 'You can paste this command directly into your terminal or AI conversation.', 'success');
  };

  const handleViewSource = () => {
    triggerToast('Opening remote repository', `Redirecting you to ${capsule.sourceRepo}`, 'info');
  };

  const handleReport = () => {
    triggerToast('Capsule reported for review', 'Our security operations center will review this version within 2 hours.', 'warning');
  };

  const handleChoiceChange = (question: string, value: string) => {
    setSelectedChoices(prev => ({
      ...prev,
      [question]: value
    }));
    triggerToast('Configuration updated', `Set "${question}" to "${value}"`, 'success');
  };

  return (
    <div className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl border-l border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 flex flex-col transition-transform duration-300 animate-slide-over">
      
      {/* 1. Detail Header */}
      <div className="flex items-center justify-between border-b border-neutral-200 p-5 dark:border-neutral-800 shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-neutral-100 font-mono text-xs font-bold text-neutral-800 dark:bg-neutral-900 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-800">
            {capsule.name[0].toUpperCase()}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-mono font-bold text-neutral-950 dark:text-neutral-50">{capsule.name}</h2>
              <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[9px] font-mono text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                v{capsule.version}
              </span>
            </div>
            <p className="text-[11px] text-neutral-500 mt-0.5">{capsule.category} • {capsule.publisher}</p>
          </div>
        </div>

        <button 
          onClick={onClose}
          className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* 2. Sub-Tabs Bar */}
      <div className="flex border-b border-neutral-200 bg-neutral-50/50 px-5 dark:border-neutral-800 dark:bg-neutral-900/10 shrink-0">
        {(['overview', 'waves', 'security', 'changelog'] as const).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab)}
            className={`border-b-2 px-4 py-2.5 text-xs font-medium capitalize transition-colors ${
              activeSubTab === tab
                ? 'border-neutral-900 text-neutral-950 dark:border-neutral-50 dark:text-neutral-50'
                : 'border-transparent text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300'
            }`}
          >
            {tab === 'security' ? 'Safety & Sandbox' : tab === 'waves' ? 'Execution Waves' : tab}
          </button>
        ))}
      </div>

      {/* 3. Detail Body Scrollable */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">

        {activeSubTab === 'overview' && (
          <div className="space-y-6">
            
            {/* Summary */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold font-mono uppercase text-neutral-400 dark:text-neutral-500">Summary description</span>
              <p className="text-xs text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans">
                {capsule.description}
              </p>
            </div>

            {/* Prompt block card */}
            <div className="rounded-lg border border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono font-medium text-neutral-500 dark:text-neutral-400">COMMANDER CLI PROMPT</span>
                <span className="text-[9px] bg-neutral-200 text-neutral-700 px-1 py-0.5 rounded font-mono dark:bg-neutral-800 dark:text-neutral-300">LOCAL TUNNEL</span>
              </div>
              <div className="rounded bg-white p-2 border border-neutral-100 dark:bg-neutral-900 dark:border-neutral-850 flex items-center justify-between gap-4">
                <code className="text-xs font-mono text-neutral-900 dark:text-neutral-100 truncate">
                  Use VibeCache to apply the {capsule.name} capsule to this project.
                </code>
                <button
                  onClick={handleCopyPrompt}
                  className="rounded p-1 text-neutral-500 hover:bg-neutral-50 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800"
                  title="Copy Prompt"
                >
                  <Copy className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Core Action points */}
            <div className="space-y-2.5">
              <span className="text-[10px] font-bold font-mono uppercase text-neutral-400 dark:text-neutral-500">What this capsule implements</span>
              <ul className="space-y-2">
                {capsule.whatItDoes.map((item, idx) => (
                  <li key={idx} className="flex gap-2 text-xs text-neutral-600 dark:text-neutral-400 leading-normal">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Required Cliper Capabilities */}
            <div className="space-y-2">
              <span className="text-[10px] font-bold font-mono uppercase text-neutral-400 dark:text-neutral-500">Required Cliper Scope Permissions</span>
              <div className="flex flex-col gap-1.5">
                {capsule.requiredCapabilities.map((cap, idx) => (
                  <div key={idx} className="flex items-center gap-2 rounded-md border border-neutral-150 bg-neutral-50 px-2.5 py-1.5 text-xs text-neutral-600 dark:border-neutral-850 dark:bg-neutral-900 dark:text-neutral-400">
                    <Settings className="h-3.5 w-3.5 text-neutral-400 shrink-0" />
                    <span className="font-mono">{cap}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technical Parameters / Choice picker */}
            {capsule.productChoices.length > 0 && (
              <div className="border-t border-neutral-200 pt-5 space-y-4 dark:border-neutral-800">
                <div>
                  <h3 className="text-xs font-semibold text-neutral-950 dark:text-neutral-50">Customization Parameters</h3>
                  <p className="text-[11px] text-neutral-500">Tune the repository execution outputs before requesting Codex updates.</p>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  {capsule.productChoices.map((choice) => (
                    <div key={choice.question} className="space-y-1.5">
                      <label htmlFor={`choice-${choice.question}`} className="text-[11px] font-medium text-neutral-600 dark:text-neutral-400">{choice.question}</label>
                      <select
                        id={`choice-${choice.question}`}
                        value={selectedChoices[choice.question] || choice.defaultOption}
                        onChange={(e) => handleChoiceChange(choice.question, e.target.value)}
                        className="w-full rounded-md border border-neutral-200 bg-white p-1.5 text-xs text-neutral-900 focus:border-neutral-950 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
                      >
                        {choice.options.map((opt) => (
                          <option key={opt} value={opt}>{opt}</option>
                        ))}
                      </select>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stats row */}
            <div className="border-t border-neutral-200 pt-5 grid grid-cols-3 gap-2.5 dark:border-neutral-800">
              <div className="rounded-lg border border-neutral-150 bg-neutral-50/50 p-2 text-center dark:border-neutral-850 dark:bg-neutral-900/30">
                <span className="text-[10px] text-neutral-500 block uppercase font-mono tracking-wider">License</span>
                <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 mt-1 block">{capsule.license}</span>
              </div>
              <div className="rounded-lg border border-neutral-150 bg-neutral-50/50 p-2 text-center dark:border-neutral-850 dark:bg-neutral-900/30">
                <span className="text-[10px] text-neutral-500 block uppercase font-mono tracking-wider">Downloads</span>
                <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 mt-1 block">{capsule.usageCount.toLocaleString()}</span>
              </div>
              <div className="rounded-lg border border-neutral-150 bg-neutral-50/50 p-2 text-center dark:border-neutral-850 dark:bg-neutral-900/30">
                <span className="text-[10px] text-neutral-500 block uppercase font-mono tracking-wider">Sandboxed</span>
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 mt-1 block">YES</span>
              </div>
            </div>

          </div>
        )}

        {/* TIMELINE EXECUTION WAVES */}
        {activeSubTab === 'waves' && (
          <div className="space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase font-mono tracking-wider text-neutral-400">Sequence Timeline</h3>
              <p className="text-[11px] text-neutral-500 mt-1">Codex executes capsules in strict waves to guarantee dependency verification and prevent build fragmentation.</p>
            </div>

            <div className="space-y-6 relative pl-6 before:absolute before:left-2 before:top-2 before:h-[calc(100%-24px)] before:w-0.5 before:bg-neutral-200 dark:before:bg-neutral-800">
              {capsule.executionWaves.map((wave, index) => (
                <div key={index} className="relative">
                  {/* Indicator marker */}
                  <div className="absolute -left-6 top-1 flex h-4 w-4 items-center justify-center rounded-full border border-white bg-neutral-900 text-[10px] font-bold text-white dark:border-neutral-950 dark:bg-neutral-100 dark:text-neutral-900">
                    {index + 1}
                  </div>
                  
                  <div className="space-y-1.5">
                    <h4 className="text-xs font-mono font-bold text-neutral-950 dark:text-neutral-50">{wave.title}</h4>
                    <p className="text-[11px] text-neutral-500 leading-normal">{wave.description}</p>
                    
                    <div className="rounded-lg bg-neutral-50/50 border border-neutral-100 p-2.5 dark:bg-neutral-900/20 dark:border-neutral-900">
                      <span className="text-[9px] font-mono font-medium text-neutral-400 uppercase tracking-wider block mb-1">Target Files Edits</span>
                      <ul className="space-y-1">
                        {wave.tasks.map((task, tid) => (
                          <li key={tid} className="text-xs font-mono text-neutral-600 dark:text-neutral-400 flex items-center gap-1.5">
                            <span className="h-1 w-1 bg-neutral-400 rounded-full" />
                            {task}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Verification commands */}
            <div className="space-y-2 border-t border-neutral-200 pt-5 dark:border-neutral-800">
              <span className="text-[10px] font-bold font-mono uppercase text-neutral-400 dark:text-neutral-500 block">Post-Execution Telemetry Tests</span>
              <div className="space-y-1.5">
                {capsule.verificationCommands.map((cmd, idx) => (
                  <div key={idx} className="flex items-center justify-between rounded bg-neutral-950 px-3 py-2 text-xs font-mono text-neutral-300">
                    <span>{cmd}</span>
                    <span className="text-[9px] text-neutral-500">TEST {idx+1}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SECURITY & SAFETY REVIEW */}
        {activeSubTab === 'security' && (
          <div className="space-y-6">
            
            {/* Safety Score header */}
            <div className="flex items-center justify-between rounded-xl border border-neutral-200 bg-neutral-50/50 p-4 dark:border-neutral-800 dark:bg-neutral-950">
              <div>
                <span className="text-[10px] font-mono font-medium text-neutral-400 block">STATIC TELEMETRY SAFETY REVIEW</span>
                <span className="text-lg font-bold text-neutral-900 dark:text-neutral-100 block mt-1">Audit Score: {capsule.safetyReview.score}/100</span>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                <ShieldCheck className="h-7 w-7" />
              </div>
            </div>

            {/* Safety Checklist indicators */}
            <div className="space-y-3">
              <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">Grounded Sandbox Guidelines</h3>
              <div className="grid gap-3 sm:grid-cols-2">
                
                <div className="flex items-start gap-2.5 rounded-lg border border-neutral-150 p-3 dark:border-neutral-850">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">No Destructive Mutations</span>
                    <p className="text-[11px] text-neutral-500 mt-0.5">Statically verified that no recursive rimraf or destructive delete operations are invoked.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-lg border border-neutral-150 p-3 dark:border-neutral-850">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">No Secrets Exposure</span>
                    <p className="text-[11px] text-neutral-500 mt-0.5">Scanned for hardcoded credential keys or leak patterns into logs.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-lg border border-neutral-150 p-3 dark:border-neutral-850">
                  {capsule.safetyReview.noUnboundedNetwork ? (
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  ) : (
                    <Clock className="h-4.5 w-4.5 text-amber-500 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">Bounded Network Queries</span>
                    <p className="text-[11px] text-neutral-500 mt-0.5">
                      {capsule.safetyReview.noUnboundedNetwork 
                        ? 'Requires zero external third-party internet downloads during runtime.'
                        : 'Contacts verified RPC/API Gateways safely over authorized pipelines.'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5 rounded-lg border border-neutral-150 p-3 dark:border-neutral-850">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">Fully Sandboxed Edits</span>
                    <p className="text-[11px] text-neutral-500 mt-0.5">Restricts target edits to inside the approved workspace folders index rules.</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Analysis summary text */}
            <div className="space-y-1.5">
              <span className="text-[10px] font-bold font-mono uppercase text-neutral-400 dark:text-neutral-500 block">Analysis Summary</span>
              <p className="text-xs text-neutral-600 dark:text-neutral-450 leading-relaxed font-sans">
                {capsule.safetyReview.summary}
              </p>
            </div>

          </div>
        )}

        {/* CHANGELOG TAB */}
        {activeSubTab === 'changelog' && (
          <div className="space-y-6">
            <h3 className="text-xs font-semibold uppercase font-mono tracking-wider text-neutral-400">Release History</h3>
            
            <div className="space-y-6">
              {capsule.changelog.map((log) => (
                <div key={log.version} className="border-b border-neutral-150 pb-5 last:border-0 dark:border-neutral-850">
                  <div className="flex justify-between items-baseline">
                    <span className="text-xs font-mono font-bold text-neutral-950 dark:text-neutral-50">Version {log.version}</span>
                    <span className="text-[11px] text-neutral-400 font-mono">{log.date}</span>
                  </div>
                  <ul className="space-y-1.5 mt-3 pl-4 list-disc text-xs text-neutral-600 dark:text-neutral-400">
                    {log.changes.map((item, idx) => (
                      <li key={idx} className="leading-relaxed">{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* 4. Action bar */}
      <div className="border-t border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950 shrink-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          
          <div className="flex items-center gap-2">
            <button
              onClick={handleViewSource}
              className="rounded bg-white border border-neutral-200 px-3 py-1.5 text-xs text-neutral-700 hover:bg-neutral-100 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-850 flex items-center gap-1 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5" /> Source
            </button>
            <button
              onClick={handleReport}
              className="rounded text-neutral-400 hover:text-rose-500 p-1.5 transition-colors cursor-pointer"
              title="Report suspicious behavior or policy break"
            >
              <AlertOctagon className="h-4.5 w-4.5" />
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyPrompt}
              className="rounded border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-800 hover:bg-neutral-100 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-850 cursor-pointer"
            >
              Copy Prompt
            </button>
            <button
              onClick={() => onOpenUseModal(capsule)}
              className={`rounded px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                codexConnected 
                  ? 'bg-neutral-900 text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200'
                  : 'bg-neutral-100 text-neutral-400 border border-neutral-200 dark:bg-neutral-900 dark:text-neutral-600 dark:border-neutral-800'
              }`}
            >
              Use with Codex
            </button>
          </div>

        </div>
      </div>

    </div>
  );
}
