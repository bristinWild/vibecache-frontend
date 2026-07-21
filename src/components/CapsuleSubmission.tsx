import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Terminal, 
  CheckCircle2, 
  Loader2, 
  ArrowRight, 
  Plus, 
  FileCheck2, 
  Info, 
  GitPullRequest, 
  Play, 
  ChevronRight, 
  ExternalLink, 
  X 
} from 'lucide-react';
import { Capsule } from '../types';

interface CapsuleSubmissionProps {
  onAddSubmittedCapsule: (capsule: Capsule) => void;
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
}

type StepState = 'Draft' | 'Submitted' | 'Automated validation' | 'Maintainer review' | 'Approved' | 'Published';

export default function CapsuleSubmission({
  onAddSubmittedCapsule,
  triggerToast
}: CapsuleSubmissionProps) {
  
  // Stepper state
  const [activeStep, setActiveStep] = useState<StepState>('Draft');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationLogs, setValidationLogs] = useState<string[]>([]);
  const [showValidationWindow, setShowValidationWindow] = useState(false);

  // Form Fields State
  const [name, setName] = useState('');
  const [capsuleId, setCapsuleId] = useState('');
  const [category, setCategory] = useState<'Frontend' | 'Backend' | 'SDK' | 'CLI' | 'MCP' | 'Data' | 'DevOps'>('Frontend');
  const [summary, setSummary] = useState('');
  const [tech, setTech] = useState('React, Tailwind');
  const [sourceRepo, setSourceRepo] = useState('github.com/author/capsule-custom');
  const [license, setLicense] = useState('MIT');
  const [publisher, setPublisher] = useState('Independent Dev');
  
  // Checklist states
  const [checklist, setChecklist] = useState({
    noDestructiveActions: false,
    noSecretsExposed: false,
    noUnboundedNetwork: false,
    groundedTargets: false,
    verificationCmds: false,
    failureBehavior: false,
    docsIncluded: false,
  });

  const stepsList: StepState[] = ['Draft', 'Submitted', 'Automated validation', 'Maintainer review', 'Approved', 'Published'];

  const handleToggleCheck = (key: keyof typeof checklist) => {
    setChecklist(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  const handleAutoFillMock = () => {
    setName('custom-redis-cache');
    setCapsuleId('custom-redis-cache');
    setCategory('Backend');
    setSummary('Scaﬀold highly resilient client caching rules using clean Redis configurations.');
    setTech('Redis, Node.js, Express');
    setSourceRepo('github.com/bristin/capsule-redis-caching');
    setLicense('Apache-2.0');
    setPublisher('Borah Labs');
    setChecklist({
      noDestructiveActions: true,
      noSecretsExposed: true,
      noUnboundedNetwork: true,
      groundedTargets: true,
      verificationCmds: true,
      failureBehavior: true,
      docsIncluded: true,
    });
    triggerToast('Mock fields auto-filled', 'Ready to submit for validation loop.', 'success');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Check checklist values
    const checklistUnchecked = Object.values(checklist).some(val => !val);
    if (checklistUnchecked) {
      triggerToast('Review Checklist required', 'Please read and certify all security checkpoints before publishing.', 'warning');
      return;
    }

    if (!name.trim() || !capsuleId.trim()) {
      triggerToast('Missing parameters', 'Please provide a valid Capsule Name and ID.', 'warning');
      return;
    }

    setIsSubmitting(true);
    setActiveStep('Submitted');
    setValidationLogs([]);
    setShowValidationWindow(true);

    // Simulate validation progression
    const logs = [
      'Initializing static telemetry scanner on ' + name + ' capsule...',
      'Mapping AST dependencies for node_modules validation...',
      'Verifying permission capabilities: File System changes sandbox boundary...',
      '✓ Safety Static Check: Score 94/100',
      'Checking security checklist: Passed.',
      'Analyzing repository targets: verified matching standard folders.',
      'Generating simulated dry-run planning wave...',
      'Validation successful. Forwarding workflow metadata to maintainers board...'
    ];

    let count = 0;
    const interval = setInterval(() => {
      if (count < logs.length) {
        setValidationLogs(prev => [...prev, logs[count]]);
        count++;
      } else {
        clearInterval(interval);
        setIsSubmitting(false);
        setActiveStep('Approved');
        triggerToast('Capsule Approved', `Telemetry automated review succeeded for "${name}".`, 'success');

        // Create new capsule structure
        const submittedCapsule: Capsule = {
          id: capsuleId.toLowerCase().trim(),
          name: name.toLowerCase().trim(),
          summary: summary || 'Custom workspace capsule workflow.',
          description: summary || 'No extensive description was provided by the independent author, but telemetry testing passed.',
          category: category,
          version: '1.0.0',
          approvalStatus: 'Approved',
          publisher: publisher || 'Borah Labs',
          compatibilityTags: tech.split(',').map(t => t.trim()).filter(Boolean),
          usageCount: 1,
          verificationStatus: 'Verified',
          license: license || 'MIT',
          sourceRepo: sourceRepo || 'github.com/vibecache/submitted',
          whatItDoes: [
            'Implements custom modules inside the approved source paths directory index.',
            'Hooks up verification capabilities checks automatically.'
          ],
          requiredCapabilities: ['Custom files writes inside subdirectory indexes'],
          executionWaves: [
            {
              title: 'Wave 1: Custom integration file scaffold',
              description: 'Configures source file additions mapped during review.',
              tasks: ['Write src/lib/customCapsule.ts']
            }
          ],
          productChoices: [],
          verificationCommands: ['npm run lint'],
          safetyReview: {
            score: 94,
            noDestructiveActions: true,
            noSecretsExposed: true,
            noUnboundedNetwork: true,
            sandboxed: true,
            summary: 'Statically checked successfully. High compatibility score with local environment configurations.'
          },
          changelog: [
            { version: '1.0.0', date: '2026-07-21', changes: ['Initial verified release.'] }
          ]
        };

        onAddSubmittedCapsule(submittedCapsule);
      }
    }, 400);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200 pb-5 dark:border-neutral-800">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
            Submit a Capsule
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            Publish a vetted, approved workflow automation template for the community and Codex.
          </p>
        </div>

        <button
          onClick={handleAutoFillMock}
          className="rounded-md border border-neutral-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-50 dark:border-neutral-850 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 cursor-pointer"
        >
          Auto-Fill custom-redis-cache
        </button>
      </div>

      {/* Visual Workflow Stepper Tracker */}
      <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
        <span className="text-[10px] font-bold font-mono uppercase text-neutral-400 tracking-wider block mb-4">Submission workflow lifecycle tracker</span>
        
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {stepsList.map((step, idx) => {
            const isCurrent = activeStep === step;
            const isPast = stepsList.indexOf(activeStep) > idx;
            return (
              <React.Fragment key={step}>
                <div className="flex items-center gap-1.5">
                  <div className={`flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-mono font-bold transition-all ${
                    isCurrent ? 'bg-neutral-900 text-white dark:bg-neutral-50 dark:text-neutral-950' :
                    isPast ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-400' :
                    'bg-neutral-50 text-neutral-400 border border-neutral-150 dark:bg-neutral-900 dark:border-neutral-850'
                  }`}>
                    {isPast ? '✓' : idx + 1}
                  </div>
                  <span className={`text-xs font-medium font-sans ${isCurrent ? 'text-neutral-950 font-semibold dark:text-neutral-50' : 'text-neutral-400'}`}>
                    {step}
                  </span>
                </div>
                {idx < stepsList.length - 1 && (
                  <ChevronRight className="hidden md:block h-3.5 w-3.5 text-neutral-300 dark:text-neutral-700" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        
        {/* Left 2 Columns: Submission Form */}
        <div className="md:col-span-2 rounded-xl border border-neutral-200 bg-white p-6 dark:border-neutral-800 dark:bg-neutral-950">
          <form onSubmit={handleSubmit} className="space-y-4">
            
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="submit-name" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Capsule Name *</label>
                <input
                  id="submit-name"
                  type="text"
                  placeholder="e.g. custom-redis-cache"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setCapsuleId(e.target.value.toLowerCase().replace(/\s+/g, '-'));
                  }}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="submit-id" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Capsule ID (Read-only)</label>
                <input
                  id="submit-id"
                  type="text"
                  placeholder="custom-redis-cache"
                  readOnly
                  value={capsuleId}
                  className="w-full rounded-md border border-neutral-200 bg-neutral-50 p-2 text-xs font-mono text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900"
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="submit-cat" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Category *</label>
                <select
                  id="submit-cat"
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
                >
                  <option value="Frontend">Frontend</option>
                  <option value="Backend">Backend</option>
                  <option value="SDK">SDK</option>
                  <option value="CLI">CLI</option>
                  <option value="MCP">MCP</option>
                  <option value="Data">Data</option>
                  <option value="DevOps">DevOps</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label htmlFor="submit-tech" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Technologies (comma separated)</label>
                <input
                  id="submit-tech"
                  type="text"
                  placeholder="React, Express, Redis"
                  value={tech}
                  onChange={(e) => setTech(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="submit-summary" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Capsule Summary (1 sentence) *</label>
              <textarea
                id="submit-summary"
                rows={2}
                placeholder="Injects robust node clients and setups standard cache key validation schemas..."
                required
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 focus:border-neutral-900 focus:outline-hidden"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="submit-repo" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Source Repository URL *</label>
                <input
                  id="submit-repo"
                  type="text"
                  placeholder="github.com/username/capsule-module"
                  required
                  value={sourceRepo}
                  onChange={(e) => setSourceRepo(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="submit-license" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">License *</label>
                <input
                  id="submit-license"
                  type="text"
                  placeholder="MIT"
                  required
                  value={license}
                  onChange={(e) => setLicense(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 focus:border-neutral-900 focus:outline-hidden"
                />
              </div>
            </div>

            <div className="space-y-1.5 pb-2">
              <label htmlFor="submit-pub" className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">Author / Publisher Name</label>
              <input
                id="submit-pub"
                type="text"
                placeholder="Independent Dev"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 focus:border-neutral-900 focus:outline-hidden"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-md bg-neutral-950 py-2.5 text-center text-xs font-semibold text-white hover:bg-neutral-800 disabled:bg-neutral-400 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  <span>Running Static Analysis checks...</span>
                </>
              ) : (
                <span>Submit Capsule for Verification</span>
              )}
            </button>

          </form>

          {/* Verification Command Window Overlay inside submissions */}
          {showValidationWindow && (
            <div className="mt-6 rounded-lg border border-neutral-200 bg-neutral-950 p-4 font-mono text-xs text-neutral-200 shadow-inner">
              <div className="flex items-center justify-between border-b border-neutral-800 pb-2 mb-2 text-[10px] text-neutral-500 uppercase tracking-wider font-bold">
                <span>Verification Scanner Pipeline Logs</span>
                <button 
                  onClick={() => setShowValidationWindow(false)}
                  className="text-neutral-500 hover:text-neutral-300"
                >
                  Close logs
                </button>
              </div>
              <div className="space-y-1 max-h-40 overflow-y-auto">
                {validationLogs.map((log, index) => (
                  <p key={index} className={log.startsWith('✓') ? 'text-emerald-400' : 'text-neutral-300'}>
                    {log}
                  </p>
                ))}
                {isSubmitting && <p className="text-neutral-500 animate-pulse">&gt; Processing sandbox static audit checks...</p>}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Security checklist & Stepper details */}
        <div className="space-y-6">
          
          {/* Review checklist */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 space-y-4">
            <div>
              <h3 className="text-xs font-bold text-neutral-900 dark:text-neutral-50 uppercase tracking-wider font-mono">Telemetry Security Checklist</h3>
              <p className="text-[11px] text-neutral-500 mt-1 leading-normal">Our validator checks these claims statically. Checkboxes MUST be explicitly certified before submit.</p>
            </div>

            <div className="space-y-2.5">
              
              <button
                type="button"
                onClick={() => handleToggleCheck('noDestructiveActions')}
                className="flex w-full items-start gap-2.5 text-left cursor-pointer"
              >
                <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  checklist.noDestructiveActions 
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-950' 
                    : 'border-neutral-300 bg-white'
                }`}>
                  {checklist.noDestructiveActions && <span className="text-[10px]">✓</span>}
                </div>
                <div>
                  <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">No hidden destructive actions</span>
                  <span className="text-[10px] text-neutral-500 leading-normal block mt-0.5">Will not delete folders recursively or replace unauthorized config keys.</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleToggleCheck('noSecretsExposed')}
                className="flex w-full items-start gap-2.5 text-left cursor-pointer"
              >
                <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  checklist.noSecretsExposed 
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-950' 
                    : 'border-neutral-300 bg-white'
                }`}>
                  {checklist.noSecretsExposed && <span className="text-[10px]">✓</span>}
                </div>
                <div>
                  <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">No secret exposure</span>
                  <span className="text-[10px] text-neutral-500 leading-normal block mt-0.5">Avoids requesting private credentials or serializing secret API tokens inside telemetry outputs.</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleToggleCheck('noUnboundedNetwork')}
                className="flex w-full items-start gap-2.5 text-left cursor-pointer"
              >
                <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  checklist.noUnboundedNetwork 
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-950' 
                    : 'border-neutral-300 bg-white'
                }`}>
                  {checklist.noUnboundedNetwork && <span className="text-[10px]">✓</span>}
                </div>
                <div>
                  <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">No unbounded network requests</span>
                  <span className="text-[10px] text-neutral-500 leading-normal block mt-0.5">Executions are encapsulated. Will not download executable files inside tasks waves.</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleToggleCheck('groundedTargets')}
                className="flex w-full items-start gap-2.5 text-left cursor-pointer"
              >
                <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  checklist.groundedTargets 
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-950' 
                    : 'border-neutral-300 bg-white'
                }`}>
                  {checklist.groundedTargets && <span className="text-[10px]">✓</span>}
                </div>
                <div>
                  <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">Grounded repository targets</span>
                  <span className="text-[10px] text-neutral-500 leading-normal block mt-0.5">Changes target correct relative project indices and conform to standard frameworks.</span>
                </div>
              </button>

              <button
                type="button"
                onClick={() => handleToggleCheck('verificationCmds')}
                className="flex w-full items-start gap-2.5 text-left cursor-pointer"
              >
                <div className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                  checklist.verificationCmds 
                    ? 'border-neutral-900 bg-neutral-900 text-white dark:border-neutral-50 dark:bg-neutral-50 dark:text-neutral-950' 
                    : 'border-neutral-300 bg-white'
                }`}>
                  {checklist.verificationCmds && <span className="text-[10px]">✓</span>}
                </div>
                <div>
                  <span className="text-xs font-semibold block text-neutral-900 dark:text-neutral-100">Verification commands included</span>
                  <span className="text-[10px] text-neutral-500 leading-normal block mt-0.5">Provides direct test strings for automated telemetry audits.</span>
                </div>
              </button>

            </div>
          </div>

          {/* Privacy statement indicator */}
          <div className="flex gap-2.5 rounded-lg border border-neutral-150 bg-neutral-50/50 p-4 dark:border-neutral-850 dark:bg-neutral-900/10 text-[10px] text-neutral-500 leading-normal">
            <Info className="h-4.5 w-4.5 text-neutral-400 shrink-0 mt-0.5" />
            <span>Community submissions are securely sandboxed inside our automated Docker runner, and are reviewed by core maintainers before being flagged as approved.</span>
          </div>

        </div>

      </div>

    </div>
  );
}
