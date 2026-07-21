import React, { useState, useMemo } from 'react';
import { 
  Search, 
  SlidersHorizontal, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  Sparkles, 
  ChevronRight, 
  Terminal, 
  Info, 
  X, 
  Cpu, 
  AlertTriangle, 
  BookOpen, 
  Check, 
  RefreshCw, 
  ExternalLink 
} from 'lucide-react';
import { Capsule, ActiveTab } from '../types';

interface MarketplaceProps {
  capsules: Capsule[];
  onSelectCapsule: (capsuleId: string) => void;
  codexConnected: boolean;
  triggerToast: (title: string, desc: string, type?: 'success' | 'info' | 'warning') => void;
  onOpenUseModal: (capsule: Capsule) => void;
  cliConnected?: boolean;
  apiSource?: string;
}

export default function Marketplace({
  capsules,
  onSelectCapsule,
  codexConnected,
  triggerToast,
  onOpenUseModal,
  cliConnected = false,
  apiSource = 'local CLI'
}: MarketplaceProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPublisher, setSelectedPublisher] = useState<string>('All');
  const [selectedApproval, setSelectedApproval] = useState<string>('All');
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('most_used');

  // Compute unique publishers and tech tags from all capsules
  const publishers = useMemo(() => {
    const list = new Set<string>();
    capsules.forEach(c => list.add(c.publisher));
    return ['All', ...Array.from(list)];
  }, [capsules]);

  const technologies = useMemo(() => {
    const list = new Set<string>();
    capsules.forEach(c => c.compatibilityTags.forEach(t => list.add(t)));
    return ['All', ...Array.from(list)];
  }, [capsules]);

  // Categories list
  const categories = ['All', 'Frontend', 'Backend', 'SDK', 'CLI', 'MCP', 'Data', 'DevOps'];

  // Filtering logic
  const filteredCapsules = useMemo(() => {
    return capsules
      .filter(c => {
        const matchesSearch = 
          c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
          c.publisher.toLowerCase().includes(searchQuery.toLowerCase());
        
        const matchesCategory = selectedCategory === 'All' || c.category === selectedCategory;
        const matchesPublisher = selectedPublisher === 'All' || c.publisher === selectedPublisher;
        const matchesApproval = selectedApproval === 'All' || c.approvalStatus === selectedApproval;
        const matchesTech = selectedTech === 'All' || c.compatibilityTags.includes(selectedTech);

        return matchesSearch && matchesCategory && matchesPublisher && matchesApproval && matchesTech;
      })
      .sort((a, b) => {
        if (sortBy === 'most_used') return b.usageCount - a.usageCount;
        if (sortBy === 'recently_updated') return b.version.localeCompare(a.version); // mock sorting
        if (sortBy === 'recommended') return a.safetyReview.score > b.safetyReview.score ? -1 : 1;
        if (sortBy === 'a_z') return a.name.localeCompare(b.name);
        return 0;
      });
  }, [capsules, searchQuery, selectedCategory, selectedPublisher, selectedApproval, selectedTech, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedPublisher('All');
    setSelectedApproval('All');
    setSelectedTech('All');
    setSortBy('most_used');
    triggerToast('Filters reset', 'Displaying all approved marketplace capsules.', 'info');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className={`flex items-center justify-between rounded-lg border px-3 py-2 text-[11px] font-mono ${cliConnected ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-950 dark:bg-emerald-950/20 dark:text-emerald-300' : 'border-neutral-200 bg-neutral-50 text-neutral-500 dark:border-neutral-800 dark:bg-neutral-950'}`}>
        <span>{cliConnected ? `LIVE · ${apiSource} registry` : 'PROTOTYPE · VibeCache API unavailable'}</span>
        <span>{capsules.length} capsules indexed</span>
      </div>
      
      {/* Search and Sort Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-neutral-200 pb-5 dark:border-neutral-800">
        <div className="relative flex-1 max-w-lg">
          <Search className="absolute top-2.5 left-3 h-4 w-4 text-neutral-400 dark:text-neutral-500" />
          <input
            id="marketplace-search-input"
            type="text"
            placeholder="Search verified capsule workflows (e.g. stripe, dark-theme)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-md border border-neutral-200 bg-white py-1.5 pl-9 pr-4 text-xs text-neutral-900 placeholder-neutral-400 focus:border-neutral-900 focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:placeholder-neutral-500 dark:focus:border-neutral-50"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute top-2.5 right-3 text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-300"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <label htmlFor="sort-dropdown" className="text-xs font-medium text-neutral-500 dark:text-neutral-400">
            Sort by:
          </label>
          <select
            id="sort-dropdown"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="rounded-md border border-neutral-200 bg-white px-2.5 py-1.5 text-xs text-neutral-900 focus:border-neutral-900 focus:outline-hidden dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100 dark:focus:border-neutral-50"
          >
            <option value="most_used">Most Used</option>
            <option value="recently_updated">Recently Updated</option>
            <option value="recommended">Recommended Safety</option>
            <option value="a_z">Alphabetical (A-Z)</option>
          </select>

          {(selectedCategory !== 'All' || selectedPublisher !== 'All' || selectedApproval !== 'All' || selectedTech !== 'All' || searchQuery !== '') && (
            <button
              onClick={handleClearFilters}
              className="rounded-md border border-dashed border-neutral-300 bg-neutral-50 px-2.5 py-1.5 text-xs font-mono font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800"
            >
              Clear filters
            </button>
          )}
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-4">
        
        {/* Left Column: Filter panel */}
        <div className="md:col-span-1 space-y-5 rounded-lg border border-neutral-200 bg-white p-4.5 dark:border-neutral-800 dark:bg-neutral-950 h-fit">
          <div className="flex items-center justify-between border-b border-neutral-100 pb-2.5 dark:border-neutral-900">
            <span className="text-xs font-bold uppercase font-mono tracking-wider text-neutral-500 dark:text-neutral-400 flex items-center gap-1.5">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Filters
            </span>
          </div>

          {/* Category selection */}
          <div className="space-y-1.5">
            <label className="text-[11px] font-semibold font-mono uppercase text-neutral-400 dark:text-neutral-500">Category</label>
            <div className="flex flex-col gap-0.5">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`text-xs text-left px-2 py-1 rounded-md transition-colors flex items-center justify-between ${
                    selectedCategory === cat 
                      ? 'bg-neutral-100 font-medium text-neutral-950 dark:bg-neutral-900 dark:text-neutral-50' 
                      : 'text-neutral-600 hover:bg-neutral-50 dark:text-neutral-400 dark:hover:bg-neutral-900'
                  }`}
                >
                  <span>{cat}</span>
                  {selectedCategory === cat && <Check className="h-3 w-3" />}
                </button>
              ))}
            </div>
          </div>

          {/* Approval status */}
          <div className="space-y-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-900">
            <label className="text-[11px] font-semibold font-mono uppercase text-neutral-400 dark:text-neutral-500">Approval State</label>
            <select
              value={selectedApproval}
              onChange={(e) => setSelectedApproval(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-white p-1.5 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
            >
              <option value="All">All</option>
              <option value="Approved">Approved Only</option>
              <option value="Reviewing">Under Review</option>
              <option value="Draft">Drafts</option>
            </select>
          </div>

          {/* Technologies */}
          <div className="space-y-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-900">
            <label className="text-[11px] font-semibold font-mono uppercase text-neutral-400 dark:text-neutral-500">Technology Compatibility</label>
            <select
              value={selectedTech}
              onChange={(e) => setSelectedTech(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-white p-1.5 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
            >
              {technologies.map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>

          {/* Publishers */}
          <div className="space-y-1.5 pt-3 border-t border-neutral-100 dark:border-neutral-900">
            <label className="text-[11px] font-semibold font-mono uppercase text-neutral-400 dark:text-neutral-500">Publisher</label>
            <select
              value={selectedPublisher}
              onChange={(e) => setSelectedPublisher(e.target.value)}
              className="w-full rounded-md border border-neutral-200 bg-white p-1.5 text-xs text-neutral-900 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-100"
            >
              {publishers.map(pub => (
                <option key={pub} value={pub}>{pub}</option>
              ))}
            </select>
          </div>
          
          <div className="pt-2">
            <div className="flex gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-[10px] text-neutral-500 leading-normal dark:border-neutral-800 dark:bg-neutral-900/40">
              <Info className="h-3.5 w-3.5 shrink-0 text-neutral-400 mt-0.5" />
              <span>Only approved workflows are featured in the default marketplace indexing. Hover tags to view target file-system scopes.</span>
            </div>
          </div>
        </div>

        {/* Right Column: Cards Grid */}
        <div className="md:col-span-3 space-y-4">
          
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-neutral-500">
              Showing {filteredCapsules.length} of {capsules.length} capsules
            </span>
          </div>

          {filteredCapsules.length === 0 ? (
            <div className="rounded-xl border border-dashed border-neutral-200 bg-white py-12 px-4 text-center dark:border-neutral-800 dark:bg-neutral-950">
              <SlidersHorizontal className="mx-auto h-8 w-8 text-neutral-300 dark:text-neutral-700" />
              <h3 className="text-xs font-semibold text-neutral-900 dark:text-neutral-100 mt-3">No capsules match the active criteria</h3>
              <p className="text-[11px] text-neutral-500 mt-1 max-w-sm mx-auto">
                Try widening your search string or resetting specific category, tech stack, or approval state filters.
              </p>
              <button
                onClick={handleClearFilters}
                className="mt-4 rounded-md bg-neutral-900 px-3.5 py-1.5 text-xs font-medium text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200 cursor-pointer"
              >
                Reset Marketplace Filters
              </button>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {filteredCapsules.map((capsule) => {
                const isApproved = capsule.approvalStatus === 'Approved';
                return (
                  <div
                    key={capsule.id}
                    className="flex flex-col justify-between rounded-xl border border-neutral-200 bg-white p-4 hover:border-neutral-400 hover:shadow-xs dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-600 transition-all group"
                  >
                    <div>
                      {/* Top labels */}
                      <div className="flex items-center justify-between gap-1">
                        <div className="flex items-center gap-1.5">
                          <span className="rounded-sm bg-neutral-100 px-1.5 py-0.5 text-[9px] font-mono text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
                            {capsule.category}
                          </span>
                          
                          {isApproved ? (
                            <span className="inline-flex items-center gap-0.5 rounded-sm bg-emerald-50 px-1 py-0.5 text-[9px] font-mono font-medium text-emerald-800 dark:bg-emerald-950/30 dark:text-emerald-400">
                              <ShieldCheck className="h-2.5 w-2.5" /> Approved
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-0.5 rounded-sm bg-amber-50 px-1 py-0.5 text-[9px] font-mono font-medium text-amber-800 dark:bg-amber-950/30 dark:text-amber-400">
                              <Clock className="h-2.5 w-2.5" /> Under Review
                            </span>
                          )}
                        </div>
                        <span className="text-[10px] text-neutral-400 font-mono">
                          v{capsule.version}
                        </span>
                      </div>

                      {/* Title & Desc */}
                      <div className="mt-2.5">
                        <button
                          onClick={() => onSelectCapsule(capsule.id)}
                          className="text-xs font-mono font-semibold text-neutral-950 hover:underline dark:text-neutral-50 text-left block"
                        >
                          {capsule.name}
                        </button>
                        <p className="text-[11px] text-neutral-500 mt-1 line-clamp-3 leading-normal">
                          {capsule.summary}
                        </p>
                      </div>

                      {/* Compatibility row */}
                      <div className="mt-3 flex flex-wrap gap-1">
                        {capsule.compatibilityTags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-xs border border-neutral-150 bg-neutral-50 px-1 py-0.5 text-[9px] font-mono text-neutral-500 dark:border-neutral-850 dark:bg-neutral-900"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Bottom Action Section */}
                    <div className="mt-5 pt-3.5 border-t border-neutral-100 dark:border-neutral-900 flex items-center justify-between gap-2">
                      <div className="flex flex-col">
                        <span className="text-[9px] text-neutral-400 uppercase font-mono tracking-wider">
                          Publisher
                        </span>
                        <span className="text-[10px] text-neutral-700 dark:text-neutral-300 font-medium truncate max-w-[100px]">
                          {capsule.publisher}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onSelectCapsule(capsule.id)}
                          className="rounded bg-neutral-50 border border-neutral-200 px-2 py-1 text-[11px] font-medium text-neutral-700 hover:bg-neutral-100 dark:bg-neutral-900 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-800 cursor-pointer"
                        >
                          View Details
                        </button>
                        
                        <button
                          onClick={() => onOpenUseModal(capsule)}
                          className={`rounded px-2.5 py-1 text-[11px] font-medium transition-all cursor-pointer ${
                            codexConnected 
                              ? 'bg-neutral-950 text-white hover:bg-neutral-800 dark:bg-neutral-50 dark:text-neutral-950 dark:hover:bg-neutral-200'
                              : 'bg-neutral-100 text-neutral-400 border border-neutral-200 dark:bg-neutral-900 dark:text-neutral-600 dark:border-neutral-800'
                          }`}
                        >
                          Use with Codex
                        </button>
                      </div>
                    </div>

                  </div>
                );
              })}
            </div>
          )}
        </div>

      </div>

    </div>
  );
}
