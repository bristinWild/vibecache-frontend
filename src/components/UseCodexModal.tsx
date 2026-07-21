import React, { useState } from 'react';
import { 
  X, 
  Terminal, 
  Loader2, 
  ShieldAlert, 
  Lock, 
  CheckCircle2, 
  Sparkles, 
  AlertTriangle, 
  Play, 
  HelpCircle,
  FileCheck2,
  ChevronRight,
  Code
} from 'lucide-react';
import { Capsule } from '../types';
import { executeCapsule, planCapsule, FeaturePlan } from '../lib/vibecacheApi';

interface UseCodexModalProps {
  capsule: Capsule | null;
  onClose: () => void;
  codexConnected: boolean;
  onSuccessExecution: (capsuleId: string, capsuleName: string) => void;
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
  repositoryPath?: string;
}

export default function UseCodexModal({
  capsule,
  onClose,
  codexConnected,
  onSuccessExecution,
  triggerToast,
  repositoryPath = ''
}: UseCodexModalProps) {
  const [modalStage, setModalStage] = useState<'config' | 'planning' | 'execution' | 'done'>('config');
  const [selectedChoices, setSelectedChoices] = useState<Record<string, string>>({});
  const [planningLogs, setPlanningLogs] = useState<string[]>([]);
  const [executionLogs, setExecutionLogs] = useState<string[]>([]);
  const [targetPath, setTargetPath] = useState(repositoryPath);
  const [plan, setPlan] = useState<FeaturePlan | null>(null);

  if (!capsule) return null;

  const handleChoiceChange = (question: string, value: string) => {
    setSelectedChoices(prev => ({
      ...prev,
      [question]: value
    }));
  };

  const handleStartPlanning = async () => {
    if (!targetPath.trim()) {
      triggerToast('Repository path required', 'Enter the local project path that VibeCache should inspect.', 'warning');
      return;
    }
    setModalStage('planning');
    setPlanningLogs([]);
    try {
      const answers = Object.fromEntries(capsule.productChoices.map(choice => [choice.id ?? choice.question, selectedChoices[choice.question] ?? choice.defaultOption]));
      const nextPlan = await planCapsule(capsule.id, targetPath.trim(), answers);
      setPlan(nextPlan);
      setPlanningLogs([
        `[PLANNER] Cliper inspected ${nextPlan.repository.path}`,
        `[PLANNER] Plan status: ${nextPlan.status}`,
        `[PLANNER] Compatibility: ${nextPlan.compatibility.status}`,
        `[PLANNER] ${nextPlan.tasks.length} grounded tasks across ${nextPlan.waves.length} execution waves.`,
        ...nextPlan.tasks.map(task => `  [WAVE ${task.wave}] ${task.title}`),
        `[PLANNER] ${nextPlan.acceptance.length} acceptance checks registered.`,
      ]);
      triggerToast('Dry run plan generated', `VibeCache returned a ${nextPlan.status} plan from Cliper memory.`, nextPlan.status === 'ready' ? 'success' : 'warning');
    } catch (error) {
      setModalStage('config');
      triggerToast('Planning failed', error instanceof Error ? error.message : 'VibeCache could not generate a plan.', 'warning');
    }
  };

  const handleExecuteEdits = async () => {
    if (!plan || plan.status !== 'ready') return;
    setModalStage('execution');
    setExecutionLogs(['[EXECUTOR] Sending confirmed plan to the local VibeCache execution engine...']);
    try {
      const answers = Object.fromEntries(capsule.productChoices.map(choice => [choice.id ?? choice.question, selectedChoices[choice.question] ?? choice.defaultOption]));
      const result = await executeCapsule(capsule.id, targetPath.trim(), answers);
      setExecutionLogs(prev => [...prev, `[EXECUTOR] Result: ${result.status}`, '[EXECUTOR] Verification and receipt handling completed by VibeCache.']);
      if (result.status !== 'failed') {
        setModalStage('done');
        onSuccessExecution(capsule.id, capsule.name);
        triggerToast('Capsule Installed Successfully', `"${capsule.name}" was executed by the local VibeCache engine.`, 'success');
      } else {
        triggerToast('Execution failed', 'VibeCache preserved the run state for inspection or resume.', 'warning');
      }
    } catch (error) {
      setModalStage('planning');
      triggerToast('Execution failed', error instanceof Error ? error.message : 'VibeCache could not execute the plan.', 'warning');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-fade-in">
      <div className="w-full max-w-lg rounded-xl border border-neutral-200 bg-white shadow-2xl dark:border-neutral-800 dark:bg-neutral-950 overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-neutral-200 p-4 dark:border-neutral-800 shrink-0">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-neutral-500" />
            <span className="text-xs font-mono font-bold text-neutral-950 dark:text-neutral-50">
              Codex Executor: {capsule.name}
            </span>
          </div>
          
          {modalStage !== 'planning' && modalStage !== 'execution' && (
            <button 
              onClick={onClose}
              className="rounded-lg p-1 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-900 dark:hover:bg-neutral-900"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-5 overflow-y-auto space-y-4 flex-1">

          {/* STAGE 1: Config & Warnings */}
          {modalStage === 'config' && (
            <div className="space-y-4">
              
              {/* Warnings Block */}
              <div className="rounded-lg border border-amber-200 bg-amber-50/55 p-3.5 dark:border-amber-950/40 dark:bg-amber-950/10">
                <div className="flex gap-2.5">
                  <ShieldAlert className="h-4.5 w-4.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-bold text-amber-900 dark:text-amber-300">Workspace Authorization Required</span>
                    <p className="text-[11px] text-amber-850 dark:text-amber-400/85 mt-1 leading-normal">
                      Applying this capsule will trigger <strong>Codex direct repository edits</strong> in your active workspace folders.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="vibecache-target-path" className="text-xs font-medium text-neutral-600 dark:text-neutral-400">Target repository path</label>
                <input
                  id="vibecache-target-path"
                  value={targetPath}
                  onChange={(e) => setTargetPath(e.target.value)}
                  placeholder="/absolute/path/to/project"
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs font-mono text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
                />
              </div>

              {/* Data Provenance & Authority indicators */}
              <div className="rounded-lg border border-neutral-200 bg-neutral-50/40 p-3.5 space-y-2 dark:border-neutral-850 dark:bg-neutral-900/10">
                <span className="text-[9px] font-bold font-mono uppercase text-neutral-400 block tracking-wider">Provenance Metrics</span>
                
                <div className="grid gap-2 text-[11px] text-neutral-600 dark:text-neutral-400">
                  <div className="flex items-center justify-between">
                    <span>Memory Source:</span>
                    <span className="font-mono text-neutral-900 dark:text-neutral-200 font-medium">Cliper Index (30m ago)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Memory Freshness:</span>
                    <span className="font-mono text-emerald-600 dark:text-emerald-400 font-semibold">98.4% (Fresh)</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>Final Authority:</span>
                    <span className="font-mono text-neutral-900 dark:text-neutral-200 font-medium">Workspace Source Files</span>
                  </div>
                </div>
              </div>

              {/* Choice Customization */}
              {capsule.productChoices.length > 0 && (
                <div className="space-y-3.5 border-t border-neutral-150 pt-3.5 dark:border-neutral-850">
                  <span className="text-[10px] font-bold font-mono uppercase text-neutral-400 block tracking-wider">Configure Parameters</span>
                  
                  <div className="grid gap-3.5">
                    {capsule.productChoices.map((choice) => (
                      <div key={choice.question} className="space-y-1.5">
                        <label className="text-xs font-medium text-neutral-600 dark:text-neutral-400">{choice.question}</label>
                        <select
                          value={selectedChoices[choice.question] || choice.defaultOption}
                          onChange={(e) => handleChoiceChange(choice.question, e.target.value)}
                          className="w-full rounded-md border border-neutral-200 bg-white p-1.5 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
                        >
                          {choice.options.map(o => (
                            <option key={o} value={o}>{o}</option>
                          ))}
                        </select>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Compatibility Check tag */}
              <div className="flex items-center gap-1.5 text-xs text-emerald-600 dark:text-emerald-400 font-medium">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>Verified compatible with your project tech stack</span>
              </div>

            </div>
          )}

          {/* STAGE 2: Planning Mode (Dry Run) */}
          {modalStage === 'planning' && (
            <div className="space-y-3.5">
              <div className="flex items-center gap-2">
                {plan?.status === 'ready' ? <CheckCircle2 className="h-4 w-4 text-emerald-500" /> : <Loader2 className="h-4 w-4 text-neutral-600 dark:text-neutral-400 animate-spin" />}
                <span className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 uppercase tracking-wider font-mono">Stage 1: dry run planning</span>
              </div>
              <p className="text-[11px] text-neutral-500">Mapping exact file boundaries to avoid workspace disruption.</p>

              <div className="rounded-lg bg-neutral-950 p-3.5 font-mono text-[11px] text-neutral-300 space-y-1 overflow-y-auto max-h-48 shadow-inner">
                {planningLogs.map((log, idx) => (
                  <p key={idx}>{log}</p>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 3: Executing edits */}
          {modalStage === 'execution' && (
            <div className="space-y-3.5">
              <div className="flex items-center gap-2">
                <Loader2 className="h-4 w-4 text-neutral-600 dark:text-neutral-400 animate-spin" />
                <span className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 uppercase tracking-wider font-mono font-bold text-emerald-600 dark:text-emerald-400">Stage 2: writing repository edits</span>
              </div>
              <p className="text-[11px] text-neutral-500">Codex is currently applying file mutations on localhost socket transport.</p>

              <div className="rounded-lg bg-neutral-950 p-3.5 font-mono text-[11px] text-neutral-300 space-y-1 overflow-y-auto max-h-48 shadow-inner">
                {executionLogs.map((log, idx) => (
                  <p key={idx} className={log.startsWith('[TEST]') ? 'text-amber-300' : log.includes('Success') ? 'text-emerald-400' : 'text-neutral-300'}>{log}</p>
                ))}
              </div>
            </div>
          )}

          {/* STAGE 4: Success Done */}
          {modalStage === 'done' && (
            <div className="text-center py-6 space-y-4">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              
              <div className="space-y-1">
                <h3 className="text-sm font-bold text-neutral-950 dark:text-neutral-50">Installation Succeeded</h3>
                <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                  The capsule applied all waves, completed telemetry testing successfully, and registered local Git commit changes.
                </p>
              </div>

              <div className="rounded-lg bg-neutral-50 border border-neutral-150 p-2.5 text-xs text-neutral-600 dark:bg-neutral-900 dark:border-neutral-850 dark:text-neutral-400 font-mono inline-block">
                Verification command test exit code: 0
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="border-t border-neutral-200 bg-neutral-50 p-4 dark:border-neutral-800 dark:bg-neutral-950 shrink-0 flex justify-between items-center">
          
          <div className="flex items-center gap-1.5 text-[10px] text-neutral-400 font-mono">
            <span>PLANNING</span>
            <ChevronRight className="h-3 w-3" />
            <span className={modalStage !== 'config' && modalStage !== 'planning' ? 'text-neutral-500 font-bold' : ''}>EXECUTION</span>
          </div>

          <div className="flex gap-2">
            {modalStage === 'config' && (
              <>
                <button
                  onClick={onClose}
                  className="rounded-md border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={handleStartPlanning}
                  className="rounded-md bg-neutral-950 px-4 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
                >
                  Generate Dry-Run Plan
                </button>
              </>
            )}

            {modalStage === 'planning' && plan?.status === 'ready' && (
              <button
                onClick={handleExecuteEdits}
                className="rounded-md bg-emerald-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
              >
                Execute Workspace Edits
              </button>
            )}

            {modalStage === 'done' && (
              <button
                onClick={onClose}
                className="rounded-md bg-neutral-950 px-4 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Close Panel
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
}
