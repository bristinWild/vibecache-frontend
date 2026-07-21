import React, { useState, useMemo } from 'react';
import { 
  Activity, 
  CheckCircle2, 
  XCircle, 
  AlertCircle, 
  HelpCircle, 
  SlidersHorizontal, 
  Terminal, 
  Clock, 
  RotateCw, 
  Search, 
  Layers, 
  ArrowUpRight 
} from 'lucide-react';
import { ActivityLog } from '../types';

interface ActivityProps {
  activities: ActivityLog[];
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
}

export default function ActivityView({
  activities,
  triggerToast
}: ActivityProps) {
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredActivities = useMemo(() => {
    return activities.filter(act => {
      const matchesStatus = statusFilter === 'All' || act.status === statusFilter;
      const matchesType = typeFilter === 'All' || act.type === typeFilter;
      const matchesSearch = searchQuery.trim() === '' || 
        act.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        act.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      return matchesStatus && matchesType && matchesSearch;
    });
  }, [activities, statusFilter, typeFilter, searchQuery]);

  const handleTriggerSync = () => {
    triggerToast('Cliper sync requested', 'All repository memory caches have been scheduled for recalculation.', 'success');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200 pb-5 dark:border-neutral-800">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50 font-sans">
            Audit logs & System Activity
          </h1>
          <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">
            Real-time chronological events, capsule executions, validations, and cliper crawler records.
          </p>
        </div>

        <button
          onClick={handleTriggerSync}
          className="flex items-center gap-1.5 rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
        >
          <RotateCw className="h-3.5 w-3.5" />
          <span>Force Sync Workspace</span>
        </button>
      </div>

      {/* Filter panel */}
      <div className="rounded-xl border border-neutral-200 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex flex-wrap items-center gap-4">
          
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute top-2.5 left-3 h-4 w-4 text-neutral-400 dark:text-neutral-500" />
            <input
              id="activity-search-input"
              type="text"
              placeholder="Search event logs..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-white py-1.5 pl-9 pr-4 text-xs text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
            />
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 font-mono">Status:</span>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-md border border-neutral-200 bg-white p-1.5 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
            >
              <option value="All">All Statuses</option>
              <option value="Successful">Successful</option>
              <option value="Failed">Failed</option>
              <option value="Needs Review">Needs Review</option>
              <option value="Waiting for Input">Waiting for Input</option>
            </select>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-neutral-500 dark:text-neutral-400 font-mono">Event Type:</span>
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="rounded-md border border-neutral-200 bg-white p-1.5 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
            >
              <option value="All">All Types</option>
              <option value="installation">Installations</option>
              <option value="plan_generation">Plan generations</option>
              <option value="verification">Verification tests</option>
              <option value="cliper_sync">Cliper syncs</option>
              <option value="update">Updates</option>
              <option value="review">Submissions Review</option>
            </select>
          </div>

        </div>
      </div>

      {/* Main timeline listing */}
      <div className="rounded-xl border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950 overflow-hidden">
        
        {filteredActivities.length === 0 ? (
          <div className="py-12 text-center">
            <Activity className="mx-auto h-8 w-8 text-neutral-300 dark:text-neutral-700" />
            <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 mt-2">No matching events logged</h3>
            <p className="text-[11px] text-neutral-500 mt-1">Try widening your filters or search terms.</p>
          </div>
        ) : (
          <div className="divide-y divide-neutral-100 dark:divide-neutral-900">
            {filteredActivities.map((act) => {
              
              // Map icons to status
              let statusIcon = <CheckCircle2 className="h-4.5 w-4.5 text-emerald-500 shrink-0" />;
              let statusBg = 'bg-emerald-50 dark:bg-emerald-950/20';
              
              if (act.status === 'Failed') {
                statusIcon = <XCircle className="h-4.5 w-4.5 text-rose-500 shrink-0" />;
                statusBg = 'bg-rose-50/50 dark:bg-rose-950/20';
              } else if (act.status === 'Needs Review') {
                statusIcon = <AlertCircle className="h-4.5 w-4.5 text-amber-500 shrink-0" />;
                statusBg = 'bg-amber-50 dark:bg-amber-950/20';
              } else if (act.status === 'Waiting for Input') {
                statusIcon = <HelpCircle className="h-4.5 w-4.5 text-blue-500 shrink-0" />;
                statusBg = 'bg-blue-50 dark:bg-blue-950/20';
              }

              return (
                <div key={act.id} className="p-4 flex items-start gap-4 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/40 transition-colors">
                  
                  {/* Event indicator */}
                  <div className={`p-2 rounded-lg shrink-0 ${statusBg}`}>
                    {statusIcon}
                  </div>

                  {/* Body text details */}
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                      <span className="text-xs font-bold text-neutral-950 dark:text-neutral-50 font-sans">
                        {act.title}
                      </span>
                      <span className="text-[10px] text-neutral-400 font-mono shrink-0">
                        {new Date(act.timestamp).toLocaleString()}
                      </span>
                    </div>
                    
                    <p className="text-xs text-neutral-500 leading-normal mt-1 font-sans">
                      {act.description}
                    </p>

                    {/* Metadata indicators */}
                    <div className="mt-2.5 flex flex-wrap items-center gap-3 text-[10px] font-mono text-neutral-400">
                      <span className="flex items-center gap-1 rounded bg-neutral-100 px-1.5 py-0.5 dark:bg-neutral-850 dark:text-neutral-300">
                        TYPE: {act.type.toUpperCase()}
                      </span>
                      <span>•</span>
                      <span>By: {act.user}</span>
                      {act.capsuleId && (
                        <>
                          <span>•</span>
                          <span className="text-neutral-600 dark:text-neutral-300">Capsule ID: {act.capsuleId}</span>
                        </>
                      )}
                      {act.projectId && (
                        <>
                          <span>•</span>
                          <span className="text-neutral-600 dark:text-neutral-300">Project: {act.projectId}</span>
                        </>
                      )}
                    </div>
                  </div>

                </div>
              );
            })}
          </div>
        )}

      </div>

    </div>
  );
}
