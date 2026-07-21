import React, { useState, useEffect } from 'react';
import { MOCK_CAPSULES, MOCK_PROJECTS, MOCK_ACTIVITIES } from './data';
import { Capsule, Project, ActivityLog, ActiveTab } from './types';
import Navigation from './components/Navigation';
import Overview from './components/Overview';
import Marketplace from './components/Marketplace';
import CapsuleDetail from './components/CapsuleDetail';
import Projects from './components/Projects';
import ProjectBrief from './components/ProjectBrief';
import CapsuleSubmission from './components/CapsuleSubmission';
import ActivityView from './components/Activity';
import SettingsView from './components/Settings';
import UseCodexModal from './components/UseCodexModal';
import { fetchCliCapsules } from './lib/vibecacheApi';
import { useAuth } from './auth';
import AuthModal from './components/AuthModal';
import { deleteProject as deletePersistedProject, loadWorkspace, saveActivity, saveProject } from './lib/workspacePersistence';
import { X, CheckCircle, Info, AlertTriangle, AlertCircle, Sparkles } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('overview');
  const [darkMode, setDarkMode] = useState<boolean>(true); // Default to gorgeous dark mode as requested
  const [codexConnected, setCodexConnected] = useState<boolean>(true);
  const [globalSearchQuery, setGlobalSearchQuery] = useState<string>('');
  const [selectedCapsuleId, setSelectedCapsuleId] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  // Custom states that allow live prototype actions
  const [capsules, setCapsules] = useState<Capsule[]>(MOCK_CAPSULES);
  const [projects, setProjects] = useState<Project[]>(MOCK_PROJECTS);
  const [activities, setActivities] = useState<ActivityLog[]>(MOCK_ACTIVITIES);
  const [useCodexCapsule, setUseCodexCapsule] = useState<Capsule | null>(null);
  const [cliConnected, setCliConnected] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const { user, signOut } = useAuth();
  const apiSource = import.meta.env.VITE_VIBECACHE_API_URL || 'local CLI';

  const requireAuth = (action: string): boolean => {
    if (user) return true;
    setShowAuth(true);
    triggerToast('Sign in required', `Sign in to ${action} with VibeCache.`, 'info');
    return false;
  };

  // Toast State
  const [toast, setToast] = useState<{
    visible: boolean;
    title: string;
    desc: string;
    type: 'success' | 'info' | 'warning';
  }>({
    visible: false,
    title: '',
    desc: '',
    type: 'success'
  });

  const triggerToast = (title: string, desc: string, type: 'success' | 'info' | 'warning' = 'success') => {
    setToast({
      visible: true,
      title,
      desc,
      type
    });
  };

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        setToast(prev => ({ ...prev, visible: false }));
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toast.visible]);

  // Dark mode trigger
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  useEffect(() => {
    fetchCliCapsules()
      .then(liveCapsules => {
        if (liveCapsules.length) {
          setCapsules(liveCapsules);
          setCliConnected(true);
        }
      })
      .catch(() => setCliConnected(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    loadWorkspace(user.id).then(workspace => {
      if (workspace.projects.length) setProjects(workspace.projects);
      if (workspace.activities.length) setActivities(workspace.activities);
    }).catch(error => {
      triggerToast('Workspace load failed', error instanceof Error ? error.message : 'Could not load your saved workspace.', 'warning');
    });
  }, [user?.id]);

  const handleSelectCapsule = (capsuleId: string) => {
    setSelectedCapsuleId(capsuleId);
  };

  const handleSelectProjectBrief = (project: Project) => {
    setSelectedProject(project);
  };

  const handleAddProject = (newProj: Project) => {
    setProjects(prev => [newProj, ...prev]);
    if (user) void saveProject(user.id, newProj).catch(error => triggerToast('Project save failed', error instanceof Error ? error.message : 'Could not save this project.', 'warning'));
  };

  const handleUpdateProject = (updatedProject: Project) => {
    setProjects(prev => prev.map(project => project.id === updatedProject.id ? updatedProject : project));
    setSelectedProject(updatedProject);
    if (user) void saveProject(user.id, updatedProject).catch(error => triggerToast('Project save failed', error instanceof Error ? error.message : 'Could not save this project.', 'warning'));
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
    if (user) void deletePersistedProject(user.id, projectId).catch(error => triggerToast('Project delete failed', error instanceof Error ? error.message : 'Could not delete this project.', 'warning'));
    if (selectedProject?.id === projectId) {
      setSelectedProject(null);
    }
  };

  const handleRestoreDefaultProjects = () => {
    setProjects(MOCK_PROJECTS);
  };

  const handleAddSubmittedCapsule = (newCapsule: Capsule) => {
    setCapsules(prev => [newCapsule, ...prev]);
    // Create activity record for submission
    const newAct: ActivityLog = {
      id: `act-${Date.now()}`,
      type: 'review',
      title: `Capsule "${newCapsule.name}" published`,
      description: `Author successfully certified checklist targets. Approved and added to catalog indexing.`,
      status: 'Successful',
      timestamp: new Date().toISOString(),
      capsuleId: newCapsule.id,
      user: newCapsule.publisher
    };
    setActivities(prev => [newAct, ...prev]);
    if (user) void saveActivity(user.id, newAct).catch(error => triggerToast('Activity save failed', error instanceof Error ? error.message : 'Could not save this activity.', 'warning'));
    if (user) void saveActivity(user.id, newAct);
    // Redirect to marketplace to view it
    setActiveTab('marketplace');
    triggerToast('Capsule Published', `"${newCapsule.name}" is now live in the approved library indices.`, 'success');
  };

  const handleSuccessExecution = (capsuleId: string, capsuleName: string) => {
    // Generate new activity log
    const newAct: ActivityLog = {
      id: `act-${Date.now()}`,
      type: 'installation',
      title: `Applied ${capsuleName} capsule`,
      description: `Injected standard configuration waves into workspace files correctly.`,
      status: 'Successful',
      timestamp: new Date().toISOString(),
      capsuleId,
      user: 'Antigravity Codex'
    };
    setActivities(prev => [newAct, ...prev]);

    // Update active projects' mock execution records to demonstrate real feedback
    if (projects.length > 0) {
      setProjects(prev => {
        return prev.map((p, idx) => {
          if (idx === 0) {
            return {
              ...p,
              health: 'Healthy',
              lastCliperSync: new Date().toISOString(),
              recentExecutions: [
                {
                  capsuleId,
                  capsuleName,
                  status: 'Success',
                  date: new Date().toISOString(),
                  txHash: `tx_${Math.random().toString(16).substring(2, 8)}`
                },
                ...p.recentExecutions
              ]
            };
          }
          return p;
        });
      });
      if (user && projects[0]) void saveProject(user.id, {
        ...projects[0],
        health: 'Healthy',
        lastCliperSync: new Date().toISOString(),
        recentExecutions: [{ capsuleId, capsuleName, status: 'Success', date: new Date().toISOString() }, ...projects[0].recentExecutions],
      });
    }
  };

  const selectedCapsuleObj = capsules.find(c => c.id === selectedCapsuleId) || null;

  return (
    <div className="min-h-screen bg-[#fcfcfc] text-[#171717] dark:bg-[#0a0a0a] dark:text-[#f5f5f5] flex flex-col font-sans transition-colors duration-200">
      
      {/* 1. Global Navigation Frame */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          // When navigating, clear detailed pages overrides
          setSelectedProject(null);
        }}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        codexConnected={codexConnected}
        setCodexConnected={setCodexConnected}
        globalSearchQuery={globalSearchQuery}
        setGlobalSearchQuery={setGlobalSearchQuery}
        onSelectCapsule={handleSelectCapsule}
        allCapsules={capsules}
        userEmail={user?.email}
        onAuth={() => setShowAuth(true)}
        onSignOut={() => void signOut().then(() => triggerToast('Signed out', 'Workspace actions are locked until you sign in again.', 'info'))}
        triggerToast={triggerToast}
      />

      {/* 2. Primary Page Content Container */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
        
        {/* If selectedProject brief is active, override view to display ProjectBrief component */}
        {selectedProject ? (
          <ProjectBrief
            project={selectedProject}
            onBack={() => setSelectedProject(null)}
            allCapsules={capsules}
            onSelectCapsule={handleSelectCapsule}
            onUpdateProject={handleUpdateProject}
            triggerToast={triggerToast}
          />
        ) : (
          <>
            {activeTab === 'overview' && (
              <Overview
                capsules={capsules}
                projects={projects}
                activities={activities}
                setActiveTab={setActiveTab}
                codexConnected={codexConnected}
                onSelectCapsule={handleSelectCapsule}
                onSelectProject={handleSelectProjectBrief}
                onToggleCodex={() => setCodexConnected(!codexConnected)}
                triggerToast={triggerToast}
              />
            )}

            {activeTab === 'marketplace' && (
              <Marketplace
                capsules={capsules}
                cliConnected={cliConnected}
                apiSource={apiSource}
                onSelectCapsule={handleSelectCapsule}
                codexConnected={codexConnected}
                triggerToast={triggerToast}
                onOpenUseModal={(caps) => {
                  if (!requireAuth('plan and execute capsules')) return;
                  if (!codexConnected) {
                    triggerToast('Codex disconnected', 'Enable Codex socket connection in settings first.', 'warning');
                  } else {
                    setUseCodexCapsule(caps);
                  }
                }}
              />
            )}

            {activeTab === 'projects' && (
              <Projects
                projects={projects}
                allCapsules={capsules}
                onSelectProjectBrief={handleSelectProjectBrief}
                onSelectCapsule={handleSelectCapsule}
                onAddProject={handleAddProject}
                onDeleteProject={handleDeleteProject}
                onRestoreDefaultProjects={handleRestoreDefaultProjects}
                triggerToast={triggerToast}
              />
            )}

            {activeTab === 'capsules' && (
              <CapsuleSubmission
                onAddSubmittedCapsule={(capsule) => {
                  if (requireAuth('submit capsules')) handleAddSubmittedCapsule(capsule);
                }}
                triggerToast={triggerToast}
              />
            )}

            {activeTab === 'activity' && (
              <ActivityView
                activities={activities}
                triggerToast={triggerToast}
              />
            )}

            {activeTab === 'settings' && (
              <SettingsView
                codexConnected={codexConnected}
                setCodexConnected={setCodexConnected}
                triggerToast={triggerToast}
              />
            )}
          </>
        )}

      </main>

      {/* 3. Global Footer */}
      <footer className="border-t border-neutral-200 py-6 text-center text-xs text-neutral-400 dark:border-neutral-800">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-mono">VibeCache Marketplace Prototype • MIT License</span>
          <div className="flex gap-4 font-sans font-medium text-neutral-500 hover:text-neutral-700">
            <span>Uptime: 100%</span>
            <span>•</span>
            <span>Secured Sandboxed Execution Engine</span>
          </div>
        </div>
      </footer>

      {/* 4. Sliding Capsule Detail Drawer Page Overlay */}
      {selectedCapsuleId && (
        <>
          <div 
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-xs" 
            onClick={() => setSelectedCapsuleId(null)}
          />
          <CapsuleDetail
            capsule={selectedCapsuleObj}
            onClose={() => setSelectedCapsuleId(null)}
            codexConnected={codexConnected}
            onOpenUseModal={(caps) => {
              if (!requireAuth('plan and execute capsules')) return;
              setSelectedCapsuleId(null);
              setUseCodexCapsule(caps);
            }}
            triggerToast={triggerToast}
          />
        </>
      )}

      {/* 5. "Use with Codex" Interactive Planning/Execution Modal Dialog */}
      {useCodexCapsule && (
        <UseCodexModal
          capsule={useCodexCapsule}
          repositoryPath={projects[0]?.path}
          onClose={() => setUseCodexCapsule(null)}
          codexConnected={codexConnected}
          onSuccessExecution={handleSuccessExecution}
          triggerToast={triggerToast}
        />
      )}

      {showAuth && <AuthModal onClose={() => setShowAuth(false)} triggerToast={triggerToast} />}

      {/* 6. Premium Toast HUD system at bottom-right */}
      {toast.visible && (
        <div className="fixed bottom-5 right-5 z-50 flex max-w-md items-start gap-3.5 rounded-lg border border-neutral-200 bg-white p-4 shadow-xl dark:border-neutral-800 dark:bg-neutral-950 animate-slide-up">
          <div className="shrink-0 mt-0.5">
            {toast.type === 'success' && <CheckCircle className="h-5 w-5 text-emerald-500" />}
            {toast.type === 'info' && <Info className="h-5 w-5 text-blue-500" />}
            {toast.type === 'warning' && <AlertCircle className="h-5 w-5 text-amber-500" />}
          </div>
          <div className="flex-1">
            <span className="text-xs font-bold text-neutral-950 dark:text-neutral-50 block">
              {toast.title}
            </span>
            <p className="text-[11px] text-neutral-500 leading-normal mt-0.5">
              {toast.desc}
            </p>
          </div>
          <button 
            onClick={() => setToast(prev => ({ ...prev, visible: false }))}
            className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}

    </div>
  );
}
