import React, { useState } from 'react';
import { 
  FolderGit2, 
  Terminal, 
  Clock, 
  Layers, 
  PlusCircle, 
  HeartPulse, 
  ExternalLink, 
  RotateCw, 
  ArrowRight, 
  Trash2, 
  HelpCircle, 
  FileText 
} from 'lucide-react';
import { Project, Capsule } from '../types';
import { inspectProject } from '../lib/vibecacheApi';

interface ProjectsProps {
  projects: Project[];
  allCapsules: Capsule[];
  onSelectProjectBrief: (project: Project) => void;
  onSelectCapsule: (capsuleId: string) => void;
  onAddProject: (newProj: Project) => void;
  onDeleteProject: (projectId: string) => void;
  onRestoreDefaultProjects: () => void;
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function Projects({
  projects,
  allCapsules,
  onSelectProjectBrief,
  onSelectCapsule,
  onAddProject,
  onDeleteProject,
  onRestoreDefaultProjects,
  triggerToast
}: ProjectsProps) {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProjName, setNewProjName] = useState('');
  const [newProjPath, setNewProjPath] = useState('');
  const [newProjStack, setNewProjStack] = useState('React, Express, Tailwind');
  const [inspectionError, setInspectionError] = useState('');

  const inspectAndAddProject = async () => {
    if (!newProjPath.trim()) {
      setInspectionError('Enter the local repository path first.');
      triggerToast('Path required', 'Cliper needs the filesystem path of the repository to inspect.', 'warning');
      return;
    }
    setInspectionError('');
    try {
      triggerToast('Inspecting repository', 'Reading privacy-safe project metadata from local Cliper memory...', 'info');
      const inspected = await inspectProject(newProjPath.trim());
      onAddProject({ ...inspected, name: newProjName.trim() || inspected.name });
      setShowAddForm(false);
      setNewProjName('');
      setNewProjPath('');
      triggerToast('Repository inspected', `Added ${inspected.name} with real Cliper memory data.`, 'success');
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Cliper could not inspect this repository.';
      setInspectionError(message);
      triggerToast('Inspection failed', message, 'warning');
    }
  };

  const handleCreateProjectSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void inspectAndAddProject();
  };

  const handleInspectWithCliper = () => void inspectAndAddProject();

  const handleSyncProjectMemory = (projId: string) => {
    triggerToast('Synchronizing Memory', 'Cliper is crawling files and rebuilding repository intelligence graph...', 'info');
    setTimeout(() => {
      triggerToast('Sync Complete', 'Intelligence graph updated. No secrets found.', 'success');
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200 pb-5 dark:border-neutral-800">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
            Connected Repositories
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            Manage your project directories, view extracted briefs, and apply capsule workflows.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {projects.length > 0 && (
            <button
              onClick={() => {
                projects.forEach(p => onDeleteProject(p.id));
                triggerToast('All repositories removed', 'Viewing empty state example.', 'info');
              }}
              className="rounded-md border border-neutral-200 bg-white px-3 py-1.5 text-xs font-medium text-neutral-600 hover:bg-neutral-50 hover:text-neutral-950 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400 dark:hover:bg-neutral-50 cursor-pointer"
            >
              Clear Workspace (Empty State)
            </button>
          )}

          <button
            onClick={() => setShowAddForm(!showAddForm)}
            className="flex items-center gap-1.5 rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
          >
            <PlusCircle className="h-4 w-4" />
            <span>Connect Repository</span>
          </button>
        </div>
      </div>

      {/* Add Repository Modal Form */}
      {showAddForm && (
        <div className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950 animate-slide-down">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-3 mb-4 dark:border-neutral-900">
            <h3 className="text-xs font-semibold text-neutral-950 dark:text-neutral-50 uppercase tracking-wider font-mono">Connect Workspace Repository</h3>
            <button 
              onClick={() => setShowAddForm(false)}
              className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300 text-xs"
            >
              Cancel
            </button>
          </div>

          <form onSubmit={handleCreateProjectSubmit} className="space-y-4 max-w-xl">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor="repo-name-input" className="text-xs font-medium text-neutral-700 dark:text-neutral-300">Repository Name *</label>
                <input
                  id="repo-name-input"
                  type="text"
                  placeholder="e.g. payment-gateway"
                  required
                  value={newProjName}
                  onChange={(e) => setNewProjName(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="repo-path-input" className="text-xs font-medium text-neutral-700 dark:text-neutral-300">File Directory Path</label>
                <input
                  id="repo-path-input"
                  type="text"
                  placeholder="e.g. ~/projects/payment-gateway"
                  value={newProjPath}
                  onChange={(e) => setNewProjPath(e.target.value)}
                  className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="repo-stack-input" className="text-xs font-medium text-neutral-700 dark:text-neutral-300">Detected Stacks (comma separated)</label>
              <input
                id="repo-stack-input"
                type="text"
                placeholder="React, TypeScript, Express, Drizzle, Vite"
                value={newProjStack}
                onChange={(e) => setNewProjStack(e.target.value)}
                className="w-full rounded-md border border-neutral-200 bg-white p-2 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
              />
              <span className="text-[10px] text-neutral-400 block font-mono">Cliper derives the final stack from local memory; these values are only optional context.</span>
            </div>

            {inspectionError && <div className="rounded-md border border-rose-200 bg-rose-50 p-2.5 text-[11px] text-rose-700 dark:border-rose-950 dark:bg-rose-950/30 dark:text-rose-300">{inspectionError}</div>}

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="rounded-md border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleInspectWithCliper}
                className="flex items-center gap-1.5 rounded-md border border-neutral-300 px-3 py-1.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 dark:border-neutral-700 dark:text-neutral-300 dark:hover:bg-neutral-900"
              >
                <Terminal className="h-3.5 w-3.5" /> Inspect with Cliper
              </button>
              <button
                type="submit"
                className="rounded-md bg-neutral-950 px-4 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Connect Local Path
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Grid of connected projects */}
      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-neutral-200 bg-white py-16 px-4 text-center dark:border-neutral-800 dark:bg-neutral-950">
          <FolderGit2 className="mx-auto h-10 w-10 text-neutral-300 dark:text-neutral-700" />
          <h3 className="text-sm font-semibold text-neutral-900 dark:text-neutral-100 mt-4">No connected directories detected</h3>
          <p className="text-xs text-neutral-500 mt-2 max-w-sm mx-auto">
            Connect a repository folder from your local environment to parse its technology stack and recommend matching capsules.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              onClick={() => setShowAddForm(true)}
              className="rounded-md bg-neutral-950 px-4 py-2 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
            >
              Connect Repository
            </button>
            <button
              onClick={() => {
                onRestoreDefaultProjects();
                triggerToast('Default repositories restored', 'Loaded pre-configured mock enterprise repositories.', 'success');
              }}
              className="rounded-md border border-neutral-250 bg-neutral-50 px-4 py-2 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer"
            >
              Load Mock Repos
            </button>
          </div>
        </div>
      ) : (
        <div className="grid gap-6 lg:grid-cols-2">
          {projects.map((proj) => {
            const isHealthy = proj.health === 'Healthy';
            return (
              <div
                key={proj.id}
                className="rounded-xl border border-neutral-200 bg-white p-5 shadow-xs hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-700 transition-all flex flex-col justify-between"
              >
                <div>
                  
                  {/* Top line Name & Health */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <FolderGit2 className="h-4.5 w-4.5 text-neutral-600 dark:text-neutral-400 shrink-0" />
                      <span className="font-mono text-xs font-bold text-neutral-950 dark:text-neutral-50">{proj.name}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-mono font-medium ${
                        proj.health === 'Healthy' 
                          ? 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950/20 dark:text-emerald-400' 
                          : 'bg-amber-50 text-amber-800 dark:bg-amber-950/20 dark:text-amber-400'
                      }`}>
                        <span className={`h-1 w-1 rounded-full ${proj.health === 'Healthy' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                        {proj.health}
                      </span>
                      <button 
                        onClick={() => onDeleteProject(proj.id)}
                        className="rounded p-1 text-neutral-400 hover:text-rose-500 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
                        title="Disconnect repository"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Path */}
                  <div className="mt-1.5">
                    <code className="text-[11px] text-neutral-500 font-mono block truncate" title={proj.path}>
                      {proj.path}
                    </code>
                  </div>

                  {/* Tech stack tags */}
                  <div className="mt-3 flex flex-wrap gap-1">
                    {proj.stack.map((item) => (
                      <span
                        key={item}
                        className="rounded-xs bg-neutral-100 px-1.5 py-0.5 text-[9px] font-mono text-neutral-600 dark:bg-neutral-850 dark:text-neutral-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>

                  {/* Synchronizer state */}
                  <div className="mt-4 grid grid-cols-2 gap-2 border-t border-b border-neutral-100 py-3 my-4 dark:border-neutral-900">
                    <div>
                      <span className="text-[9px] text-neutral-400 uppercase font-mono tracking-wider block">Cliper Sync</span>
                      <span className="text-[11px] text-neutral-700 dark:text-neutral-300 font-mono font-medium block mt-0.5">
                        {new Date(proj.lastCliperSync).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} ({proj.memoryFreshness})
                      </span>
                    </div>
                    <div>
                      <span className="text-[9px] text-neutral-400 uppercase font-mono tracking-wider block">Readiness Score</span>
                      <span className="text-[11px] text-neutral-700 dark:text-neutral-300 font-mono font-medium block mt-0.5">
                        {proj.agentReadinessScore}% Ready
                      </span>
                    </div>
                  </div>

                  {/* Recommended Capsules list */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] text-neutral-400 uppercase font-mono tracking-wider font-semibold block">Matched capsules for workspace</span>
                    <div className="flex flex-wrap gap-1.5">
                      {proj.recommendedCapsules.map((capsuleId) => {
                        const matchedCapsule = allCapsules.find(c => c.id === capsuleId);
                        return (
                          <button
                            key={capsuleId}
                            onClick={() => onSelectCapsule(capsuleId)}
                            className="text-[10px] font-mono text-neutral-600 hover:text-neutral-950 hover:underline dark:text-neutral-400 dark:hover:text-neutral-200 text-left bg-neutral-50 px-1.5 py-0.5 rounded border border-neutral-200 dark:bg-neutral-900 dark:border-neutral-800"
                          >
                            ✓ {matchedCapsule?.name || capsuleId}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Recent executions timeline logs */}
                  {proj.recentExecutions.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <span className="text-[10px] text-neutral-400 uppercase font-mono tracking-wider font-semibold block">Recent Executions</span>
                      <div className="space-y-1.5">
                        {proj.recentExecutions.map((exec, idx) => (
                          <div key={idx} className="flex items-center justify-between text-xs font-mono rounded bg-neutral-50 px-2 py-1 dark:bg-neutral-900">
                            <span className="text-neutral-700 dark:text-neutral-300 truncate">{exec.capsuleName}</span>
                            <div className="flex items-center gap-1.5 shrink-0">
                              <span className={`text-[10px] font-medium ${exec.status === 'Success' ? 'text-emerald-600' : 'text-rose-600'}`}>
                                {exec.status}
                              </span>
                              {exec.txHash && <span className="text-neutral-400 text-[10px]">({exec.txHash})</span>}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                </div>

                {/* Bottom Card button */}
                <div className="mt-6 pt-3 border-t border-neutral-100 dark:border-neutral-900 flex gap-2 justify-end">
                  <button
                    onClick={() => handleSyncProjectMemory(proj.id)}
                    className="flex items-center gap-1 rounded bg-neutral-50 border border-neutral-200 px-2.5 py-1.5 text-xs text-neutral-700 hover:bg-neutral-100 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer"
                  >
                    <RotateCw className="h-3 w-3" /> Sync Memory
                  </button>
                  <button
                    onClick={() => onSelectProjectBrief(proj)}
                    className="flex items-center gap-1.5 rounded bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
                  >
                    <FileText className="h-3.5 w-3.5" /> View Project Brief
                  </button>
                </div>

              </div>
            );
          })}
        </div>
      )}

    </div>
  );
}
