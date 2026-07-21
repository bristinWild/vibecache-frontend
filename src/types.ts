export interface Capsule {
  id: string; // e.g., 'dark-theme'
  name: string;
  summary: string;
  description: string;
  category: 'Frontend' | 'Backend' | 'SDK' | 'CLI' | 'MCP' | 'Data' | 'DevOps';
  version: string;
  approvalStatus: 'Approved' | 'Reviewing' | 'Draft';
  publisher: string;
  compatibilityTags: string[];
  usageCount: number;
  verificationStatus: 'Verified' | 'Pending' | 'Failed';
  license: string;
  sourceRepo: string;
  whatItDoes: string[];
  requiredCapabilities: string[];
  executionWaves: {
    title: string;
    description: string;
    tasks: string[];
  }[];
  productChoices: {
    id?: string;
    question: string;
    options: string[];
    defaultOption: string;
  }[];
  verificationCommands: string[];
  safetyReview: {
    score: number; // e.g. 98/100
    noDestructiveActions: boolean;
    noSecretsExposed: boolean;
    noUnboundedNetwork: boolean;
    sandboxed: boolean;
    summary: string;
  };
  changelog: {
    version: string;
    date: string;
    changes: string[];
  }[];
}

export interface Project {
  id: string;
  name: string;
  path: string;
  stack: string[];
  lastCliperSync: string; // date-time string
  memoryFreshness: 'Fresh' | 'Stale' | 'Syncing';
  recommendedCapsules: string[]; // Capsule IDs
  recentExecutions: {
    capsuleId: string;
    capsuleName: string;
    status: 'Success' | 'Failed';
    date: string;
    txHash?: string; // Commit or tx reference
  }[];
  health: 'Healthy' | 'Needs Sync' | 'Degraded';
  architectureSummary: string;
  importantModules: {
    name: string;
    path: string;
    purpose: string;
  }[];
  repositoryCapabilities: string[];
  knownGaps: string[];
  agentReadinessScore: number; // 0-100
}

export interface ActivityLog {
  id: string;
  type: 'installation' | 'plan_generation' | 'verification' | 'cliper_sync' | 'update' | 'review';
  title: string;
  description: string;
  status: 'Successful' | 'Failed' | 'Needs Review' | 'Waiting for Input';
  timestamp: string;
  capsuleId?: string;
  projectId?: string;
  user: string;
}

export type ActiveTab = 'overview' | 'marketplace' | 'projects' | 'capsules' | 'activity' | 'settings';
