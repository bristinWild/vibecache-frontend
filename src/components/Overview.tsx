import { 
  Sparkles, 
  Terminal, 
  ShieldCheck, 
  Layers, 
  Activity as ActivityIcon, 
  Compass, 
  PlusCircle, 
  FileText, 
  Wifi, 
  WifiOff, 
  CheckCircle2, 
  Clock, 
  AlertTriangle 
} from 'lucide-react';
import { Capsule, Project, ActivityLog, ActiveTab } from '../types';

interface OverviewProps {
  capsules: Capsule[];
  projects: Project[];
  activities: ActivityLog[];
  setActiveTab: (tab: ActiveTab) => void;
  codexConnected: boolean;
  onSelectCapsule: (capsuleId: string) => void;
  onSelectProject: (project: Project) => void;
  onToggleCodex: () => void;
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function Overview({
  capsules,
  projects,
  activities,
  setActiveTab,
  codexConnected,
  onSelectCapsule,
  onSelectProject,
  onToggleCodex,
  triggerToast
}: OverviewProps) {
  
  const approvedCapsulesCount = capsules.filter(c => c.approvalStatus === 'Approved').length;
  
  // Supported project categories
  const categories = ['Frontend', 'Backend', 'SDK', 'CLI', 'MCP', 'Data', 'DevOps'];
  
  // Recent project activity - display latest 3
  const recentActivities = activities.slice(0, 3);
  
  // Recently used capsules (e.g. ones with high usage or from recent executions)
  const recentlyUsed = capsules.filter(c => c.usageCount > 3000).slice(0, 3);

  // Recommended capsules (e.g. based on stack match)
  const recommendedCapsules = capsules.filter(c => c.id === 'dark-theme' || c.id === 'stripe-subscriptions' || c.id === 'mcp-tool');

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. Welcome & Summary Section */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
            System Workspace Intelligence
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            Approving, auditing, and executing code-agent capsule pipelines over connected workspaces.
          </p>
        </div>
        
        {/* Memory freshness state */}
        <div className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white p-2 text-xs dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex h-2 w-2 rounded-full bg-emerald-500" />
          <span className="text-neutral-500">Cliper Memory Freshness:</span>
          <span className="font-mono font-medium text-neutral-900 dark:text-neutral-100">98.4% (Fresh)</span>
        </div>
      </div>

      {/* Grid of Key Analytical Widgets */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        
        {/* Widget 1: Codex Connection */}
        <div className="rounded-xl border border-neutral-200 bg-white p-4.5 shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider font-mono">Codex Status</span>
            {codexConnected ? (
              <Wifi className="h-4 w-4 text-emerald-500" />
            ) : (
              <WifiOff className="h-4 w-4 text-neutral-400" />
            )}
          </div>
          <div className="mt-3">
            <span className="text-lg font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
              {codexConnected ? 'Ready for Edits' : 'Disconnected'}
            </span>
            <p className="text-[11px] text-neutral-500 mt-1">
              {codexConnected 
                ? 'Automatic repository edits and execution waves allowed.' 
                : 'Connection missing. Code changes will run in mock preview mode.'}
            </p>
          </div>
          <button
            onClick={onToggleCodex}
            className="mt-3.5 w-full rounded-md bg-neutral-900 py-1.5 text-center text-[11px] font-medium text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-900 dark:hover:bg-neutral-200 transition-colors cursor-pointer"
          >
            {codexConnected ? 'Disconnect Agent' : 'Connect Codex'}
          </button>
        </div>

        {/* Widget 2: Approved Capsules */}
        <div className="rounded-xl border border-neutral-200 bg-white p-4.5 shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider font-mono">Approved Library</span>
            <ShieldCheck className="h-4 w-4 text-neutral-600 dark:text-neutral-400" />
          </div>
          <div className="mt-3">
            <span className="text-2xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
              {approvedCapsulesCount}
            </span>
            <span className="text-xs text-neutral-500 ml-1.5">capsules indexed</span>
            <p className="text-[11px] text-neutral-500 mt-2">
              Every capsule has been statically verified and reviewed by core maintainers.
            </p>
          </div>
        </div>

        {/* Widget 3: Connected Repositories */}
        <div className="rounded-xl border border-neutral-200 bg-white p-4.5 shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider font-mono">Workspace Health</span>
            <Layers className="h-4 w-4 text-neutral-600 dark:text-neutral-400" />
          </div>
          <div className="mt-3">
            <span className="text-lg font-bold tracking-tight text-neutral-950 dark:text-neutral-50">
              {projects.length} Workspace Projects
            </span>
            <p className="text-[11px] text-neutral-500 mt-1">
              Active synchronizer status is <span className="text-emerald-600 dark:text-emerald-400 font-medium">HEALTHY</span>. Stack matching is active.
            </p>
          </div>
          <button
            onClick={() => setActiveTab('projects')}
            className="mt-3.5 w-full rounded-md border border-neutral-200 bg-neutral-50 py-1.5 text-center text-[11px] font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
          >
            Configure Repos
          </button>
        </div>

        {/* Widget 4: Marketplace Health / Operations */}
        <div className="rounded-xl border border-neutral-200 bg-white p-4.5 shadow-xs dark:border-neutral-800 dark:bg-neutral-950">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-neutral-500 uppercase tracking-wider font-mono">VibeCache Status</span>
            <div className="flex h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
          </div>
          <div className="mt-3">
            <span className="text-lg font-bold text-neutral-950 dark:text-neutral-50 flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 shrink-0" /> All Systems Live
            </span>
            <p className="text-[11px] text-neutral-500 mt-1">
              Automated sandboxed analysis and telemetry validations running at 100% throughput.
            </p>
          </div>
          <div className="mt-2.5 flex items-center gap-2 text-[10px] font-mono text-neutral-400">
            <span>Latency: 14ms</span>
            <span>•</span>
            <span>Uptime: 99.99%</span>
          </div>
        </div>

      </div>

      {/* Main columns: Left: Actions and Recommendations | Right: Recent Activities */}
      <div className="grid gap-6 lg:grid-cols-3">
        
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-6">
          
          {/* Quick Actions Panel */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
            <h2 className="text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
              Quick Integration Actions
            </h2>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              
              <button 
                onClick={() => setActiveTab('marketplace')}
                className="flex items-start gap-3 rounded-lg border border-neutral-200 p-3 text-left hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900 transition-all cursor-pointer"
              >
                <div className="rounded-md bg-neutral-100 p-2 text-neutral-800 dark:bg-neutral-850 dark:text-neutral-200">
                  <Compass className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Browse Marketplace</span>
                  <span className="text-[11px] text-neutral-500 mt-0.5 block">Search {capsules.length} verified workflows to expand repository functions.</span>
                </div>
              </button>

              <button 
                onClick={() => {
                  if (projects.length > 0) {
                    onSelectProject(projects[0]);
                  } else {
                    triggerToast('No Connected Projects', 'Connect a workspace folder first under settings.', 'warning');
                  }
                }}
                className="flex items-start gap-3 rounded-lg border border-neutral-200 p-3 text-left hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900 transition-all cursor-pointer"
              >
                <div className="rounded-md bg-neutral-100 p-2 text-neutral-800 dark:bg-neutral-850 dark:text-neutral-200">
                  <FileText className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Create Project Brief</span>
                  <span className="text-[11px] text-neutral-500 mt-0.5 block">Extract static tech-stack overview & module summaries securely.</span>
                </div>
              </button>

              <button 
                onClick={() => setActiveTab('capsules')}
                className="flex items-start gap-3 rounded-lg border border-neutral-200 p-3 text-left hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900 transition-all cursor-pointer"
              >
                <div className="rounded-md bg-neutral-100 p-2 text-neutral-800 dark:bg-neutral-850 dark:text-neutral-200">
                  <PlusCircle className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Submit custom Capsule</span>
                  <span className="text-[11px] text-neutral-500 mt-0.5 block">Write schema pipelines, configure task waves & publish to authors list.</span>
                </div>
              </button>

              <button 
                onClick={() => {
                  onToggleCodex();
                }}
                className="flex items-start gap-3 rounded-lg border border-neutral-200 p-3 text-left hover:bg-neutral-50 dark:border-neutral-800 dark:hover:bg-neutral-900 transition-all cursor-pointer"
              >
                <div className="rounded-md bg-neutral-100 p-2 text-neutral-800 dark:bg-neutral-850 dark:text-neutral-200">
                  <Terminal className="h-4 w-4" />
                </div>
                <div>
                  <span className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 block">Initialize Codex Tunnel</span>
                  <span className="text-[11px] text-neutral-500 mt-0.5 block">Trigger workspace agent loops and connect remote developer context.</span>
                </div>
              </button>

            </div>
          </div>

          {/* Recommended Capsules */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase font-mono">
                Recommended Capsules for your Active stack
              </h2>
              <button 
                onClick={() => setActiveTab('marketplace')} 
                className="text-xs text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-50 font-medium"
              >
                View all Marketplace &rarr;
              </button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {recommendedCapsules.map((capsule) => (
                <div 
                  key={capsule.id} 
                  className="rounded-xl border border-neutral-200 bg-white p-4 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-600 transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[9px] font-mono text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                        {capsule.category}
                      </span>
                      <span className="text-[10px] text-neutral-400 font-mono">
                        v{capsule.version}
                      </span>
                    </div>
                    <h3 className="text-xs font-mono font-semibold text-neutral-950 dark:text-neutral-50 mt-2 block truncate">
                      {capsule.name}
                    </h3>
                    <p className="text-[11px] text-neutral-500 mt-1 line-clamp-2">
                      {capsule.summary}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-neutral-100 dark:border-neutral-900 flex items-center justify-between">
                    <span className="text-[10px] text-neutral-400 font-mono">
                      {capsule.usageCount.toLocaleString()} installs
                    </span>
                    <button 
                      onClick={() => onSelectCapsule(capsule.id)}
                      className="text-xs font-medium text-neutral-900 hover:underline dark:text-neutral-50 cursor-pointer"
                    >
                      Configure &rarr;
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right 1 Column: Activities & Health status */}
        <div className="space-y-6">
          
          {/* Recent Workspace activity timeline */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
            <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4 dark:border-neutral-900">
              <h2 className="text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase font-mono">
                Recent Workspace Activity
              </h2>
              <button 
                onClick={() => setActiveTab('activity')}
                className="text-[11px] text-neutral-500 hover:text-neutral-800 dark:hover:text-neutral-300"
              >
                View timeline
              </button>
            </div>

            <div className="space-y-4">
              {recentActivities.map((act) => (
                <div key={act.id} className="relative pl-5 before:absolute before:left-1.5 before:top-1.5 before:h-full before:w-0.5 before:bg-neutral-100 dark:before:bg-neutral-800 last:before:hidden">
                  {/* Timeline status point */}
                  <span className={`absolute left-0 top-1 h-3 w-3 rounded-full border border-white dark:border-neutral-950 ${
                    act.status === 'Successful' ? 'bg-emerald-500' :
                    act.status === 'Failed' ? 'bg-rose-500' :
                    act.status === 'Needs Review' ? 'bg-amber-500' : 'bg-blue-500'
                  }`} />
                  
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">
                      {act.title}
                    </span>
                    <p className="text-[11px] text-neutral-500 leading-normal">
                      {act.description}
                    </p>
                    <div className="flex items-center gap-2 mt-1 text-[10px] text-neutral-400 font-mono">
                      <span>{new Date(act.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                      <span>•</span>
                      <span>{act.user}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Supported Categories list */}
          <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950">
            <h2 className="text-xs font-semibold tracking-wider text-neutral-500 dark:text-neutral-400 uppercase font-mono mb-3">
              Certified Categories
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {categories.map((cat) => (
                <span 
                  key={cat}
                  className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1 text-xs font-mono font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                >
                  {cat}
                </span>
              ))}
            </div>
            <p className="text-[10px] text-neutral-500 mt-3 font-sans leading-normal">
              Each category maintains strict architectural boundaries, capability sandboxes, and verification commands defined in telemetry manifests.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
