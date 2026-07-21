import React, { useState } from 'react';
import { 
  LayoutDashboard, 
  ShoppingBag, 
  FolderGit2, 
  Box, 
  Activity, 
  Settings, 
  Search, 
  Bell, 
  User, 
  Moon, 
  Sun,
  CheckCircle2,
  X,
  Sparkles,
  RefreshCw,
  Terminal,
  Database
} from 'lucide-react';
import { ActiveTab, Capsule } from '../types';

interface NavigationProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  codexConnected: boolean;
  setCodexConnected: (connected: boolean) => void;
  globalSearchQuery: string;
  setGlobalSearchQuery: (query: string) => void;
  onSelectCapsule: (capsuleId: string) => void;
  allCapsules: Capsule[];
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
  userEmail?: string;
  onAuth: () => void;
  onSignOut: () => void;
}

export default function Navigation({
  activeTab,
  setActiveTab,
  darkMode,
  setDarkMode,
  codexConnected,
  setCodexConnected,
  globalSearchQuery,
  setGlobalSearchQuery,
  onSelectCapsule,
  allCapsules,
  triggerToast,
  userEmail,
  onAuth,
  onSignOut
}: NavigationProps) {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  // Filter capsules matching search query if typed
  const searchResults = globalSearchQuery.trim()
    ? allCapsules.filter(c => 
        c.name.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
        c.summary.toLowerCase().includes(globalSearchQuery.toLowerCase()) ||
        c.category.toLowerCase().includes(globalSearchQuery.toLowerCase())
      )
    : [];

  const handleToggleCodex = () => {
    const nextState = !codexConnected;
    setCodexConnected(nextState);
    if (nextState) {
      triggerToast('Codex Connected', 'Successfully established socket connection with local workspace compiler.', 'success');
    } else {
      triggerToast('Codex Disconnected', 'Terminated active pipeline. Offline mode active.', 'warning');
    }
  };

  const navItems: { id: ActiveTab; label: string; icon: React.ComponentType<any> }[] = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag },
    { id: 'projects', label: 'Projects', icon: FolderGit2 },
    { id: 'capsules', label: 'Capsules', icon: Box },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const notifications = [
    { id: 1, title: 'Memory Sync Finished', desc: 'Cliper synced core-dashboard-v3 successfully.', time: '12m ago', read: false },
    { id: 2, title: 'Automated Review Passed', desc: 'mcp-tool safety validation scored 94%.', time: '1h ago', read: false },
    { id: 3, title: 'Draft Submission Created', desc: 'New pipeline draft added to settings.', time: '1d ago', read: true }
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-neutral-200 bg-white/95 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/95 transition-colors">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6">
        
        {/* Left: Brand Logo & Title */}
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-neutral-900 text-white dark:bg-neutral-100 dark:text-neutral-900 transition-transform hover:scale-105">
            <Database className="h-4.5 w-4.5" />
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-sm font-semibold tracking-tight text-neutral-950 dark:text-neutral-50">
              VibeCache
            </span>
            <span className="text-[10px] text-neutral-500 font-mono tracking-wider -mt-0.5">
              MARKETPLACE
            </span>
          </div>
        </div>

        {/* Center: Global Search & Dropdown */}
        <div className="relative hidden max-w-md flex-1 px-4 md:block">
          <div className="relative">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-neutral-400 dark:text-neutral-500" />
            <input
              id="global-search-input"
              type="text"
              placeholder="Search approved capsules, tags, categories..."
              value={globalSearchQuery}
              onChange={(e) => {
                setGlobalSearchQuery(e.target.value);
                setShowSearchDropdown(true);
              }}
              onFocus={() => setShowSearchDropdown(true)}
              className="w-full rounded-md border border-neutral-200 bg-neutral-50 py-1.5 pl-9 pr-4 text-xs text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:bg-white focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder-neutral-500 dark:focus:border-neutral-50 dark:focus:bg-neutral-900"
            />
            {globalSearchQuery && (
              <button 
                onClick={() => { setGlobalSearchQuery(''); setShowSearchDropdown(false); }}
                className="absolute top-2.5 right-3 text-neutral-400 hover:text-neutral-600 dark:text-neutral-500 dark:hover:text-neutral-300"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Quick Search Dropdown */}
          {showSearchDropdown && globalSearchQuery.trim() && (
            <div className="absolute top-11 left-4 right-4 rounded-lg border border-neutral-200 bg-white p-2 shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
              <div className="px-2 py-1 text-[10px] font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">
                Matching Capsules ({searchResults.length})
              </div>
              {searchResults.length === 0 ? (
                <div className="px-2 py-3 text-center text-xs text-neutral-500">
                  No matching capsules found. Try "dark" or "stripe".
                </div>
              ) : (
                <div className="mt-1 space-y-1 max-h-60 overflow-y-auto">
                  {searchResults.map((capsule) => (
                    <button
                      key={capsule.id}
                      onClick={() => {
                        onSelectCapsule(capsule.id);
                        setGlobalSearchQuery('');
                        setShowSearchDropdown(false);
                      }}
                      className="flex w-full items-center justify-between rounded-md p-2 text-left hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors"
                    >
                      <div>
                        <div className="text-xs font-mono font-medium text-neutral-900 dark:text-neutral-100">
                          {capsule.name}
                        </div>
                        <div className="text-[11px] text-neutral-500 line-clamp-1">
                          {capsule.summary}
                        </div>
                      </div>
                      <span className="rounded bg-neutral-100 px-1.5 py-0.5 text-[9px] font-mono text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                        {capsule.category}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right: Actions & Indicators */}
        <div className="flex items-center gap-3">
          
          {/* Codex connection status */}
          <button
            id="connect-codex-btn"
            onClick={handleToggleCodex}
            className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-mono font-medium border transition-all ${
              codexConnected
                ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-400'
                : 'border-neutral-200 bg-neutral-50 text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400'
            }`}
            title="Click to toggle local development Codex tunnel connection"
          >
            <span className={`h-1.5 w-1.5 rounded-full ${codexConnected ? 'bg-emerald-500 animate-pulse' : 'bg-neutral-400'}`} />
            <span className="hidden sm:inline">Codex:</span>
            <span>{codexConnected ? 'Connected' : 'Disconnected'}</span>
          </button>

          {/* Dark Mode toggle */}
          <button
            id="theme-toggle-btn"
            onClick={() => setDarkMode(!darkMode)}
            className="rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 transition-colors"
            title="Toggle color theme"
          >
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          {/* Notifications bell */}
          <div className="relative">
            <button
              id="notifications-bell"
              onClick={() => {
                setShowNotifications(!showNotifications);
                setShowUserMenu(false);
              }}
              className="relative rounded-lg p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-50 transition-colors"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-blue-500" />
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 rounded-lg border border-neutral-200 bg-white p-2 shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
                <div className="flex items-center justify-between border-b border-neutral-100 pb-1.5 mb-1.5 px-2 dark:border-neutral-900">
                  <span className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">Notifications</span>
                  <button 
                    onClick={() => {
                      triggerToast('Notifications cleared', 'All updates marked as read.', 'info');
                      setShowNotifications(false);
                    }}
                    className="text-[10px] text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300 font-medium"
                  >
                    Clear All
                  </button>
                </div>
                <div className="space-y-1 max-h-60 overflow-y-auto">
                  {notifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`rounded-md p-2 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-colors ${notif.read ? 'opacity-70' : 'bg-neutral-50/50 dark:bg-neutral-900/40'}`}
                    >
                      <div className="flex justify-between items-start gap-1">
                        <span className="text-xs font-medium text-neutral-900 dark:text-neutral-100">{notif.title}</span>
                        <span className="text-[9px] text-neutral-400 font-mono shrink-0">{notif.time}</span>
                      </div>
                      <p className="text-[11px] text-neutral-500 mt-0.5">{notif.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* User Menu avatar */}
          <div className="relative">
            <button
              id="user-menu-btn"
              onClick={() => {
                setShowUserMenu(!showUserMenu);
                setShowNotifications(false);
              }}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-neutral-200 bg-neutral-100 text-neutral-800 hover:border-neutral-400 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:border-neutral-600 transition-colors"
            >
              <User className="h-4.5 w-4.5" />
            </button>

            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-56 rounded-lg border border-neutral-200 bg-white p-1.5 shadow-lg dark:border-neutral-800 dark:bg-neutral-950">
                <div className="px-2.5 py-1.5 border-b border-neutral-100 dark:border-neutral-900">
                <p className="text-xs font-semibold text-neutral-900 dark:text-neutral-100">{userEmail ? 'Authenticated user' : 'Guest viewer'}</p>
                  <p className="text-[10px] text-neutral-500 truncate font-mono">{userEmail ?? 'Sign in to unlock workspace actions'}</p>
                </div>
                <div className="py-1">
                  {userEmail ? <button 
                    onClick={() => { onSignOut(); setShowUserMenu(false); }}
                    className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-rose-600 hover:bg-rose-50 dark:text-rose-400 dark:hover:bg-rose-950/30"
                  >
                    <span>Sign out</span>
                  </button> : <button
                    onClick={() => { onAuth(); setShowUserMenu(false); }}
                    className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900"
                  >
                    <span>Sign in / Create account</span>
                  </button>}
                  <button 
                    onClick={() => { setActiveTab('settings'); setShowUserMenu(false); }}
                    className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900"
                  >
                    <Settings className="h-3.5 w-3.5" />
                    <span>Manage Settings</span>
                  </button>
                  <button 
                    onClick={() => { 
                      triggerToast('Profile Sync', 'Refreshed local access credentials successfully.', 'success'); 
                      setShowUserMenu(false); 
                    }}
                    className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-xs text-neutral-700 hover:bg-neutral-50 dark:text-neutral-300 dark:hover:bg-neutral-900"
                  >
                    <RefreshCw className="h-3.5 w-3.5 animate-spin-slow" />
                    <span>Sync Credentials</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </div>

      {/* Primary Sub-Navigation for active tab switching */}
      <div className="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 transition-colors">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <nav className="flex space-x-6 overflow-x-auto" aria-label="Tabs">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => {
                    setActiveTab(item.id);
                    setGlobalSearchQuery('');
                  }}
                  className={`flex items-center gap-1.5 border-b-2 px-1 py-2.5 text-xs font-medium transition-all focus:outline-hidden ${
                    isActive
                      ? 'border-neutral-900 text-neutral-950 dark:border-neutral-50 dark:text-neutral-50'
                      : 'border-transparent text-neutral-500 hover:border-neutral-300 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200'
                  }`}
                >
                  <Icon className={`h-3.5 w-3.5 ${isActive ? 'text-neutral-950 dark:text-neutral-50' : 'text-neutral-400 dark:text-neutral-500'}`} />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}
