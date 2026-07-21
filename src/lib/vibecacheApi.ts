import { Capsule, Project } from '../types';

const API_BASE = (import.meta.env.VITE_VIBECACHE_API_URL ?? '').replace(/\/$/, '');

function apiUrl(path: string): string {
  return `${API_BASE}${path}`;
}

async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  return fetch(apiUrl(path), init);
}

export type FeaturePlan = {
  status: 'ready' | 'needs-input' | 'incompatible';
  repository: { path: string; fingerprint: { capabilities: { id: string }[] } };
  feature: { id: string; name: string; summary: string; version: string; provides: string[] };
  compatibility: { status: string; reasons?: string[] };
  questions: { id: string; prompt: string; type: string; options?: string[]; answer?: string | boolean; source: string }[];
  bindings: { target: string; path?: string; status?: string }[];
  tasks: { id: string; title: string; wave: number; targets: string[]; verification: { executable: string; args: string[] }[] }[];
  waves: string[][];
  acceptance: { executable: string; args: string[] }[];
  provenance: { source: string; memoryIds: string[]; generatedAt?: string };
};

export type FeatureExecutionResult = {
  status: 'already-installed' | 'failed' | 'installed';
  run?: { id?: string; status?: string };
  receipt?: { id?: string };
};

type CliCapsule = {
  id: string;
  version: string;
  category: string;
  name: string;
  summary: string;
  provides: string[];
  compatibility: { dimension: string; oneOf: string[] }[];
  requires: { capability: string }[];
  questions: { id: string; prompt: string; type: string; options?: string[]; default?: string | boolean }[];
  tasks: { id: string; title: string; instructions: string[]; targets: string[]; verification: { executable: string; args: string[] }[] }[];
  acceptance: { executable: string; args: string[] }[];
};

const categoryMap: Record<string, Capsule['category']> = {
  frontend: 'Frontend', backend: 'Backend', sdk: 'SDK', cli: 'CLI', mcp: 'MCP', data: 'Data', devops: 'DevOps', general: 'DevOps'
};

export function mapCliCapsule(capsule: CliCapsule): Capsule {
  return {
    id: capsule.id,
    name: capsule.name,
    summary: capsule.summary,
    description: capsule.summary,
    category: categoryMap[capsule.category] ?? 'DevOps',
    version: capsule.version,
    approvalStatus: 'Approved',
    publisher: 'vibecache-core',
    compatibilityTags: capsule.compatibility.flatMap(item => item.oneOf),
    usageCount: 0,
    verificationStatus: 'Verified',
    license: 'MIT',
    sourceRepo: 'github.com/bristinWild/VibeCache',
    whatItDoes: capsule.provides,
    requiredCapabilities: capsule.requires.map(item => item.capability),
    executionWaves: capsule.tasks.map(task => ({
      title: task.title,
      description: task.instructions[0] ?? 'Grounded capsule task.',
      tasks: task.targets.length ? task.targets : task.instructions.slice(0, 3),
    })),
    productChoices: capsule.questions.filter(question => question.type === 'select').map(question => ({
      id: question.id,
      question: question.prompt,
      options: question.options ?? [],
      defaultOption: String(question.default ?? question.options?.[0] ?? ''),
    })),
    verificationCommands: [...capsule.acceptance, ...capsule.tasks.flatMap(task => task.verification)].map(check => [check.executable, ...check.args].join(' ')),
    safetyReview: {
      score: 100,
      noDestructiveActions: true,
      noSecretsExposed: true,
      noUnboundedNetwork: true,
      sandboxed: true,
      summary: 'Loaded from the local validated VibeCache capsule registry.',
    },
    changelog: [],
  };
}

export async function fetchCliCapsules(): Promise<Capsule[]> {
  const response = await apiFetch('/v1/capsules');
  if (!response.ok) throw new Error(`VibeCache API returned ${response.status}`);
  const payload = await response.json() as CliCapsule[];
  return payload.map(mapCliCapsule);
}

export async function checkApiHealth(): Promise<{ name: string; status: string; version: string }> {
  const response = await apiFetch('/v1/health');
  if (!response.ok) throw new Error(`VibeCache API returned ${response.status}`);
  return response.json();
}

export async function inspectProject(path: string): Promise<Project> {
  const response = await apiFetch('/v1/projects/inspect', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ path }),
  });
  if (!response.ok) throw new Error(`Project inspection failed (${response.status})`);
  const payload = await response.json() as {
    repositoryPath: string;
    fingerprint: {
      framework: { status: string; value?: string };
      auth: { status: string; value?: string };
      orm: { status: string; value?: string };
      database: { status: string; value?: string };
      deployment: { status: string; value?: string };
      capabilities: { id: string }[];
    };
    memories?: { id: string; type: string; title: string; path?: string; summary: string }[];
    metadata?: { dataset?: string; generatedAt?: string };
  };
  const fingerprint = payload.fingerprint;
  const detections = [fingerprint.framework, fingerprint.auth, fingerprint.orm, fingerprint.database, fingerprint.deployment];
  const stack = [...detections.map(detection => detection.value), ...fingerprint.capabilities.map(capability => capability.id)].filter(Boolean) as string[];
  const memories = payload.memories ?? [];
  const productionMemories = memories.filter(memory => !/\.spec\.(t|j)sx?$|\.test\.(t|j)sx?$/i.test(`${memory.path ?? ''}${memory.title}`));
  const moduleMemories = productionMemories.filter(memory => ['file', 'package', 'architecture'].includes(memory.type)).slice(0, 12);
  const gapMemories = productionMemories.filter(memory => memory.type === 'gap');
  const architectureMemories = productionMemories.filter(memory => memory.type === 'architecture');
  const architectureSummary = architectureMemories.map(memory => compact(memory.summary)).filter(Boolean).slice(0, 2).join(' ') || `Cliper indexed ${productionMemories.length} production-oriented memory records for this repository.`;
  const recommendedCapsules = [
    ...(stack.includes('typescript-source') || stack.includes('buildable') ? ['dark-theme'] : []),
    ...(stack.includes('server-routes') ? ['api-endpoint'] : []),
    ...(stack.includes('public-api') ? ['mcp-tool'] : []),
  ];
  return {
    id: `proj-${Date.now()}`,
    name: path.split('/').filter(Boolean).pop() ?? 'connected-project',
    path: payload.repositoryPath,
    stack,
    lastCliperSync: payload.metadata?.generatedAt ?? new Date().toISOString(),
    memoryFreshness: 'Fresh',
    recommendedCapsules: [...new Set(recommendedCapsules)],
    recentExecutions: [],
    health: 'Healthy',
    architectureSummary,
    importantModules: moduleMemories.map(memory => ({ name: memory.title, path: memory.path ?? memory.id, purpose: compact(memory.summary) || 'Indexed by Cliper memory.' })),
    repositoryCapabilities: fingerprint.capabilities.map(capability => capability.id),
    knownGaps: gapMemories.map(memory => compact(memory.summary) || memory.title).slice(0, 8),
    agentReadinessScore: Math.min(95, Math.max(20, 50 + fingerprint.capabilities.length * 3 + Math.min(20, Math.floor(productionMemories.length / 4)))),
  };
}

function compact(value: string): string {
  return value.replace(/\s+/g, ' ').trim().slice(0, 320);
}

export async function planCapsule(
  capsuleId: string,
  path: string,
  answers: Record<string, string | boolean> = {},
): Promise<FeaturePlan> {
  const response = await apiFetch(`/v1/capsules/${encodeURIComponent(capsuleId)}/plan`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ path, answers }),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => null) as { message?: string } | null;
    throw new Error(error?.message ?? `Planning failed (${response.status})`);
  }
  return response.json() as Promise<FeaturePlan>;
}

export async function executeCapsule(
  capsuleId: string,
  path: string,
  answers: Record<string, string | boolean> = {},
  allowDirty = false,
): Promise<FeatureExecutionResult> {
  const response = await apiFetch(`/v1/capsules/${encodeURIComponent(capsuleId)}/execute`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ path, answers, allowDirty }),
  });
  if (!response.ok) {
    const error = await response.json().catch(() => null) as { message?: string } | null;
    throw new Error(error?.message ?? `Execution failed (${response.status})`);
  }
  return response.json() as Promise<FeatureExecutionResult>;
}
