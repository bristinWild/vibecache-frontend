import { Capsule, Project, ActivityLog } from './types';

export const MOCK_CAPSULES: Capsule[] = [
  {
    id: 'dark-theme',
    name: 'dark-theme',
    summary: 'Add system-aware adaptive dark mode support with Tailwind class strategy.',
    description: 'Injects lightweight reactive state providers and tailwind toggles into index.html, App.tsx, and theme configurations. Enables flawless system preference detection with zero-flicker server-side hydration protection.',
    category: 'Frontend',
    version: '1.2.4',
    approvalStatus: 'Approved',
    publisher: 'VibeCache Core',
    compatibilityTags: ['React', 'Vite', 'Tailwind', 'Next.js'],
    usageCount: 4210,
    verificationStatus: 'Verified',
    license: 'MIT',
    sourceRepo: 'github.com/vibecache/capsule-dark-theme',
    whatItDoes: [
      'Sets up a persistent user preference state manager using native LocalStorage.',
      'Configures a MutationObserver on documentElement to watch class-list transitions.',
      'Generates standard semantic system-aware color tokens inside Tailwind configurations.',
      'Injects fluid theme transition CSS classes to reduce visual jumpiness on toggling.'
    ],
    requiredCapabilities: [
      'File edits to HTML templates',
      'Config modification for Tailwind CSS',
      'Creation of React Theme Provider context files'
    ],
    executionWaves: [
      {
        title: 'Wave 1: Context Definition',
        description: 'Create the ThemeProvider.tsx module and export global react context hooks.',
        tasks: ['Write src/components/ThemeProvider.tsx', 'Declare hook useTheme() with type definitions']
      },
      {
        title: 'Wave 2: Base Layout Integration',
        description: 'Edit entrypoint files to wrap root node and mount dark theme class switcher.',
        tasks: ['Modify src/main.tsx or layout.tsx', 'Update index.html with inline anti-flicker script']
      },
      {
        title: 'Wave 3: CSS Configuration',
        description: 'Bind CSS custom properties and declare standard tailwind.config elements.',
        tasks: ['Integrate theme extensions in CSS entry files', 'Test active compilation triggers']
      }
    ],
    productChoices: [
      {
        question: 'Default Preference',
        options: ['System Default', 'Force Dark Theme', 'Force Light Theme'],
        defaultOption: 'System Default'
      },
      {
        question: 'Flicker Prevention Script',
        options: ['Enable script in index.html', 'Omit inline script (rely on state only)'],
        defaultOption: 'Enable script in index.html'
      }
    ],
    verificationCommands: [
      'npm run lint -- --file src/components/ThemeProvider.tsx',
      'npx tailwindcss-lint check'
    ],
    safetyReview: {
      score: 99,
      noDestructiveActions: true,
      noSecretsExposed: true,
      noUnboundedNetwork: true,
      sandboxed: true,
      summary: 'Fully static client-side edits. No database mutations or third-party network outbound triggers detected during security static analysis.'
    },
    changelog: [
      {
        version: '1.2.4',
        date: '2026-06-15',
        changes: ['Fix SSR hydration mismatch on Next.js 14 layouts', 'Added smoother transition class-list injections']
      },
      {
        version: '1.2.0',
        date: '2026-03-10',
        changes: ['Introduced System preference auto-listener', 'Refactored LocalStorage serialization safety']
      }
    ]
  },
  {
    id: 'wallet-connect-tab',
    name: 'wallet-connect-tab',
    summary: 'Standard Ethers/Viem Web3 modal connection interface.',
    description: 'Scaffolds a comprehensive secure Web3 authentication module supporting WalletConnect, MetaMask, and Coinbase Wallet. Implements reactive account states, token balance queries, and network switching alerts.',
    category: 'SDK',
    version: '2.1.0',
    approvalStatus: 'Approved',
    publisher: 'Web3Approved Labs',
    compatibilityTags: ['Viem', 'Wagmi', 'React', 'TypeScript'],
    usageCount: 1890,
    verificationStatus: 'Verified',
    license: 'Apache-2.0',
    sourceRepo: 'github.com/web3labs/wallet-connect-capsule',
    whatItDoes: [
      'Adds Viem and Wagmi packages safely without breaking React 19 dependencies.',
      'Generates Web3 modal layouts matching the host design theme colors.',
      'Handles persistent connection states and multiple chains (Ethereum, Arbitrum, Optimism).',
      'Provides standard reactive hooks for balances and user-authorized contract interaction.'
    ],
    requiredCapabilities: [
      'External dependency installation',
      'Web3 provider wrapper setup at root level',
      'Adding navigation status bar wallet connect buttons'
    ],
    executionWaves: [
      {
        title: 'Wave 1: Node packages check',
        description: 'Verify node_modules and install @wagmi/core and viem safely.',
        tasks: ['Run package verification tools', 'Append dependency definitions inside package.json']
      },
      {
        title: 'Wave 2: Provider Integration',
        description: 'Scaffold global Wagmi Config provider and inject correct RPC endpoints.',
        tasks: ['Generate src/providers/Web3Provider.tsx', 'Declare standard public clients']
      },
      {
        title: 'Wave 3: Component Injection',
        description: 'Assemble beautiful connection buttons and wallet status dropdowns.',
        tasks: ['Write src/components/WalletConnectButton.tsx', 'Incorporate hook triggers']
      }
    ],
    productChoices: [
      {
        question: 'Default Network Selection',
        options: ['Ethereum Mainnet Only', 'Multi-Chain (Ethereum, Arbitrum, Base)', 'Testnets Only'],
        defaultOption: 'Multi-Chain (Ethereum, Arbitrum, Base)'
      },
      {
        question: 'UI Theme Preset',
        options: ['Match System Theme', 'Enforced Dark Minimalist', 'Glassmorphism Style'],
        defaultOption: 'Match System Theme'
      }
    ],
    verificationCommands: [
      'npm run compile',
      'npx eslint-config-web3-verify checks/wallet-modules'
    ],
    safetyReview: {
      score: 95,
      noDestructiveActions: true,
      noSecretsExposed: true,
      noUnboundedNetwork: false, // Wallet connection relies on external RPCs
      sandboxed: true,
      summary: 'Requires RPC endpoint connectivity. Uses public node gateways. Verified to be secure against private key leakage.'
    },
    changelog: [
      {
        version: '2.1.0',
        date: '2026-07-02',
        changes: ['Wagmi v2 capability compliance update', 'Optimized gas estimation preview latency']
      }
    ]
  },
  {
    id: 'api-endpoint',
    name: 'api-endpoint',
    summary: 'Clean modular REST API endpoint route creation with Express & validation.',
    description: 'Scaffolds high-throughput, type-safe route controllers with schema-validated input payloads, rate limiting middleware, and standardized JSON error responses.',
    category: 'Backend',
    version: '3.0.1',
    approvalStatus: 'Approved',
    publisher: 'VibeCache Core',
    compatibilityTags: ['Express', 'Node.js', 'Zod', 'TypeScript'],
    usageCount: 8940,
    verificationStatus: 'Verified',
    license: 'MIT',
    sourceRepo: 'github.com/vibecache/capsule-api-endpoint',
    whatItDoes: [
      'Injects standardized routing files under server/api/v1/.',
      'Configures schema-based object verification powered by Zod.',
      'Hooks rate-limiting middleware into specific path handlers.',
      'Generates mock testing suites matching Mocha/Jest standards.'
    ],
    requiredCapabilities: [
      'Creation of server controllers and router definitions',
      'Schema setup using Zod',
      'Integration with global Express server middleware chain'
    ],
    executionWaves: [
      {
        title: 'Wave 1: Scaffolding Routes',
        description: 'Assemble endpoint directories and file hierarchies matching design rules.',
        tasks: ['Write src/server/routes/api.ts', 'Establish Zod base schemas']
      },
      {
        title: 'Wave 2: Middleware Insertion',
        description: 'Configure standard error-capturing filters and validation parsers.',
        tasks: ['Declare custom express.RequestHandler templates', 'Hook error traps into app.ts']
      }
    ],
    productChoices: [
      {
        question: 'Input Verification Library',
        options: ['Zod Schemas', 'AJV JSON-Schema', 'None (Standard Javascript Parsing)'],
        defaultOption: 'Zod Schemas'
      },
      {
        question: 'Auth Middleware Guard',
        options: ['JWT Authorization Bearer', 'API Key verification headers', 'None (Public access)'],
        defaultOption: 'JWT Authorization Bearer'
      }
    ],
    verificationCommands: [
      'npm test server/routes/*.test.ts',
      'npx typescript-coverage'
    ],
    safetyReview: {
      score: 97,
      noDestructiveActions: true,
      noSecretsExposed: true,
      noUnboundedNetwork: true,
      sandboxed: true,
      summary: 'Includes robust schema checks that defend server-side entry against malicious SQL/NoSQL injections.'
    },
    changelog: [
      {
        version: '3.0.1',
        date: '2026-05-11',
        changes: ['Replaced raw query string parsing with strict URI validators', 'Decreased Express overhead in route lookup maps']
      }
    ]
  },
  {
    id: 'stripe-subscriptions',
    name: 'stripe-subscriptions',
    summary: 'Integrate full stripe portal with tier checkout workflows.',
    description: 'Enables complete enterprise-grade customer portals, tier subscription checkout workflows, and secure webhook handler endpoints. Implements complete local sync systems for database entitlement verification.',
    category: 'Backend',
    version: '4.5.0',
    approvalStatus: 'Approved',
    publisher: 'SaaS-Accelerators Inc.',
    compatibilityTags: ['Stripe SDK', 'PostgreSQL', 'Express', 'React'],
    usageCount: 5410,
    verificationStatus: 'Verified',
    license: 'Commercial-Friendly',
    sourceRepo: 'github.com/saas-accelerator/stripe-capsule',
    whatItDoes: [
      'Deploys full-stack checkout redirects using official Stripe SDK modules.',
      'Injects /api/webhooks/stripe handling cryptographic event signature approvals.',
      'Synchronizes subscription customer objects directly with user database entries.',
      'Scaffolds React pricing table cards connected directly to Stripe Product API IDs.'
    ],
    requiredCapabilities: [
      'Inject API route for Stripe webhook events',
      'Setup user billing settings page component',
      'Read/Write access to local database schema for entitlements'
    ],
    executionWaves: [
      {
        title: 'Wave 1: Server SDK Config',
        description: 'Register the Stripe client in server middleware and export secure helpers.',
        tasks: ['Write src/lib/stripe.ts with secret checking', 'Configure stripe webhook endpoint']
      },
      {
        title: 'Wave 2: Database and Schema',
        description: 'Amend User database schema to map active pricing tiers and cancel states.',
        tasks: ['Modify src/db/schema.ts or trigger migrations', 'Extend validation endpoints']
      },
      {
        title: 'Wave 3: Subscription Portal UI',
        description: 'Mount dynamic pricing component and account billing history table cards.',
        tasks: ['Create src/components/PricingTable.tsx', 'Write src/components/BillingManager.tsx']
      }
    ],
    productChoices: [
      {
        question: 'Pricing Tiers Configuration',
        options: ['3-Tier Model (Free, Pro, Enterprise)', 'Flat Monthly/Annual Toggle', 'Usage-Based Metered Plan'],
        defaultOption: '3-Tier Model (Free, Pro, Enterprise)'
      },
      {
        question: 'Webhook Database Strategy',
        options: ['Direct DB Mutation (Drizzle/Prisma)', 'Event Broker Queue (Redis/Sqs)', 'Polled Verification Only'],
        defaultOption: 'Direct DB Mutation (Drizzle/Prisma)'
      }
    ],
    verificationCommands: [
      'stripe listen --forward-to localhost:3000/api/webhooks/stripe &',
      'npm run test:stripe'
    ],
    safetyReview: {
      score: 93,
      noDestructiveActions: false, // Modifies database tables
      noSecretsExposed: true,
      noUnboundedNetwork: false, // Contacts Stripe API endpoints
      sandboxed: true,
      summary: 'Performs external database mutations. Requires client environment to provide STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET.'
    },
    changelog: [
      {
        version: '4.5.0',
        date: '2026-07-10',
        changes: ['Integrated modern stripe customer billing portal links', 'Added multi-currency auto-fallback mechanisms']
      }
    ]
  },
  {
    id: 'sdk-feature',
    name: 'sdk-feature',
    summary: 'Generic TypeScript SDK consumer helper with cache & error layers.',
    description: 'Implements smart SDK initialization wrappers with resilient fallback mechanics, exponential-backoff retries, and high-performance TTL-based in-memory caching layers.',
    category: 'SDK',
    version: '1.0.8',
    approvalStatus: 'Approved',
    publisher: 'VibeCache Core',
    compatibilityTags: ['TypeScript', 'Node.js', 'Web Standard APIs'],
    usageCount: 2130,
    verificationStatus: 'Verified',
    license: 'MIT',
    sourceRepo: 'github.com/vibecache/capsule-sdk-feature',
    whatItDoes: [
      'Builds elegant wrapper clients around raw third-party fetch endpoints.',
      'Implements standard LRU-cache limits to mitigate external billing costs.',
      'Gracefully degrades features when connection thresholds or rate-limits are breached.'
    ],
    requiredCapabilities: [
      'Establish client caches and request retry mechanics',
      'Provide diagnostic latency hook points'
    ],
    executionWaves: [
      {
        title: 'Wave 1: Cache and Client Skeleton',
        description: 'Write base memory caches and network fetch backoff logic.',
        tasks: ['Create src/lib/sdkClient.ts', 'Add retry configurations']
      }
    ],
    productChoices: [
      {
        question: 'Cache Strategy',
        options: ['In-Memory Map Cache (TTL)', 'LocalStorage Mirror (Client Only)', 'Disabled (Raw fetches only)'],
        defaultOption: 'In-Memory Map Cache (TTL)'
      }
    ],
    verificationCommands: [
      'npm run lint'
    ],
    safetyReview: {
      score: 98,
      noDestructiveActions: true,
      noSecretsExposed: true,
      noUnboundedNetwork: false,
      sandboxed: true,
      summary: 'Lightweight client layer. Fully read-only cache structure. Secure.'
    },
    changelog: [
      {
        version: '1.0.8',
        date: '2026-04-01',
        changes: ['Added clearCache() utility export', 'Improved memory garbage collection during dense requests']
      }
    ]
  },
  {
    id: 'cli-command',
    name: 'cli-command',
    summary: 'Register custom commander CLI script with pretty chalk tables.',
    description: 'Generates robust executable terminal commands configured with interactive CLI selections, multi-argument parsers, automated progress spinners, and elegant rich format reporting tables.',
    category: 'CLI',
    version: '2.0.0',
    approvalStatus: 'Approved',
    publisher: 'CLI-Tools Foundation',
    compatibilityTags: ['Commander.js', 'Inquirer.js', 'Node.js', 'Chalk'],
    usageCount: 3110,
    verificationStatus: 'Verified',
    license: 'GPL-3.0',
    sourceRepo: 'github.com/cli-tools/commander-capsule',
    whatItDoes: [
      'Adds highly customized flags and help guides inside command entry points.',
      'Displays rich real-time visual output feedback using Chalk, Ora, and Cli-table3.',
      'Provides direct sub-shell commands integration with clean signal capture handling.'
    ],
    requiredCapabilities: [
      'Creation of node-executable CLI scripts',
      'Modifying package.json bin configuration keys'
    ],
    executionWaves: [
      {
        title: 'Wave 1: Command setup',
        description: 'Scaffold executable file scripts and configure standard Commander definitions.',
        tasks: ['Create bin/cli.js', 'Register arguments and options list']
      },
      {
        title: 'Wave 2: Package integration',
        description: 'Append script aliases and binary paths inside project manifest definitions.',
        tasks: ['Add bin mappings inside package.json', 'Verify run rights via chmod +x']
      }
    ],
    productChoices: [
      {
        question: 'Output Format Style',
        options: ['Interactive color Chalk terminal', 'Raw JSON pipelines (for machine piping)', 'Markdown tables output'],
        defaultOption: 'Interactive color Chalk terminal'
      }
    ],
    verificationCommands: [
      'node bin/cli.js --help',
      'npm link && vibecache-cli test-command'
    ],
    safetyReview: {
      score: 96,
      noDestructiveActions: true,
      noSecretsExposed: true,
      noUnboundedNetwork: true,
      sandboxed: true,
      summary: 'Runs fully locally inside system node runner. Excellent command isolation.'
    },
    changelog: [
      {
        version: '2.0.0',
        date: '2026-06-20',
        changes: ['Upgraded Commander dependency version to v12', 'Corrected output buffering on long commands']
      }
    ]
  },
  {
    id: 'mcp-tool',
    name: 'mcp-tool',
    summary: 'Scaffold Model Context Protocol tool connector for Claude/Gemini agents.',
    description: 'Quickly setups fully functional MCP servers using standard JSON-RPC standards. Registers specific custom tools with semantic summaries to enable powerful agentic operations like file queries and project analysis.',
    category: 'MCP',
    version: '1.5.2',
    approvalStatus: 'Approved',
    publisher: 'ClaudeAgent Devs',
    compatibilityTags: ['MCP SDK', 'TypeScript', 'Node.js', 'JSON-RPC'],
    usageCount: 6720,
    verificationStatus: 'Verified',
    license: 'Apache-2.0',
    sourceRepo: 'github.com/modelcontextprotocol/capsule-mcp-server',
    whatItDoes: [
      'Builds high-performance Node servers talking via MCP SDK stdio transport pipelines.',
      'Exposes listTools, callTool, and inspectResource actions safely.',
      'Generates semantic schemas instructing LLMs on how and when to invoke specific commands.'
    ],
    requiredCapabilities: [
      'Creating server hooks that hook into standard input/output (stdio)',
      'Registering agent tools with explicit JSON properties schemas'
    ],
    executionWaves: [
      {
        title: 'Wave 1: Server and Types Scaffold',
        description: 'Set up base MCP Server handlers and connect standard input/output pipelines.',
        tasks: ['Create src/server/mcp.ts', 'Define JSON-RPC routing models']
      },
      {
        title: 'Wave 2: Tool Declarations',
        description: 'Write exact tool semantic definitions and register functional callback methods.',
        tasks: ['Register tool "analyze_repository" schema', 'Add code executors safely']
      }
    ],
    productChoices: [
      {
        question: 'MCP Transport Protocol',
        options: ['Standard Input/Output (Stdio)', 'HTTP with Server-Sent Events (SSE)', 'WebSocket Transport'],
        defaultOption: 'Standard Input/Output (Stdio)'
      },
      {
        question: 'Tool Strict Validation',
        options: ['Validate arguments via Ajv', 'Do not enforce schemas (Trust agent output)'],
        defaultOption: 'Validate arguments via Ajv'
      }
    ],
    verificationCommands: [
      'npx @modelcontextprotocol/inspector node src/server/mcp.js'
    ],
    safetyReview: {
      score: 94,
      noDestructiveActions: true,
      noSecretsExposed: true,
      noUnboundedNetwork: true,
      sandboxed: false, // Gives file system access to authorized LLMs
      summary: 'Gives read-only file queries access to external calling tools. Enforces workspace sandbox restrictions.'
    },
    changelog: [
      {
        version: '1.5.2',
        date: '2026-07-18',
        changes: ['Added multi-tool response batching mechanics', 'Enhanced error tracing on invalid agent schemas']
      }
    ]
  }
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: 'proj-dashboard-v3',
    name: 'core-dashboard-v3',
    path: '~/projects/enterprise/core-dashboard-v3',
    stack: ['React', 'Vite', 'Tailwind CSS', 'TypeScript', 'Node.js', 'Express'],
    lastCliperSync: '2026-07-21T05:30:00-07:00', // 30 minutes ago
    memoryFreshness: 'Fresh',
    recommendedCapsules: ['dark-theme', 'api-endpoint', 'stripe-subscriptions', 'mcp-tool'],
    recentExecutions: [
      {
        capsuleId: 'api-endpoint',
        capsuleName: 'api-endpoint',
        status: 'Success',
        date: '2026-07-19T14:20:00-07:00',
        txHash: 'c7fa98a2'
      },
      {
        capsuleId: 'dark-theme',
        capsuleName: 'dark-theme',
        status: 'Success',
        date: '2026-07-20T09:15:00-07:00',
        txHash: 'e10b2841'
      }
    ],
    health: 'Healthy',
    architectureSummary: 'An enterprise workspace UI featuring custom dashboard tiles, analytical visualizations powered by D3, and a high-performance Express server routing real-time data metrics. Structured following modern single-page-app directives layered with an autonomous service layer.',
    importantModules: [
      { name: 'Server Entrypoint', path: './server.ts', purpose: 'Handles the main Express listener, CORS routing policies, and dev environment Vite static proxies.' },
      { name: 'Core Router', path: './src/routes/dashboard.ts', purpose: 'Determines the lazy-loading view configurations and data loaders.' },
      { name: 'Database Configuration', path: './src/db/config.ts', purpose: 'Initializes the client connections with strict connection pooling attributes.' }
    ],
    repositoryCapabilities: [
      'Automatic static builds compilation via Vite compiler',
      'Unified lint checking engine',
      'Local Dev Server setup on customized high-performance ports'
    ],
    knownGaps: [
      'Missing standardized adaptive dark layout options',
      'Direct hardcoded billing validation instead of dynamic portal callbacks',
      'No structured Model Context Protocol endpoints to help agent queries'
    ],
    agentReadinessScore: 88
  },
  {
    id: 'proj-web3-portal',
    name: 'web3-liquidity-portal',
    path: '~/projects/defi/web3-liquidity-portal',
    stack: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Ethers.js', 'GraphQL'],
    lastCliperSync: '2026-07-20T12:00:00-07:00', // Yesterday
    memoryFreshness: 'Fresh',
    recommendedCapsules: ['wallet-connect-tab', 'dark-theme', 'sdk-feature'],
    recentExecutions: [
      {
        capsuleId: 'sdk-feature',
        capsuleName: 'sdk-feature',
        status: 'Failed',
        date: '2026-07-18T16:45:00-07:00'
      }
    ],
    health: 'Needs Sync',
    architectureSummary: 'Decentralized portal for automated market maker balance operations. Communicates through dense subgraphs and direct Ethereum smart contracts RPC handlers.',
    importantModules: [
      { name: 'Web3 Contract Interactor', path: './src/hooks/useContract.ts', purpose: 'Abstracts Ethers.js transaction signatures into reactive react hooks.' }
    ],
    repositoryCapabilities: [
      'Web3 transaction simulation pipelines',
      'Dense JSON schema parsers'
    ],
    knownGaps: [
      'Needs a unified secure wallet connecting modal dialog matching user components style.',
      'No cached in-memory client-side response caching causing excessive RPC provider bills.'
    ],
    agentReadinessScore: 72
  }
];

export const MOCK_ACTIVITIES: ActivityLog[] = [
  {
    id: 'act-001',
    type: 'installation',
    title: 'Executed dark-theme capsule',
    description: 'Injected ThemeProvider context and configured index.html theme persistence scripts.',
    status: 'Successful',
    timestamp: '2026-07-20T09:15:00-07:00',
    capsuleId: 'dark-theme',
    projectId: 'proj-dashboard-v3',
    user: 'Antigravity Codex'
  },
  {
    type: 'plan_generation',
    id: 'act-002',
    title: 'Generated checkout blueprint',
    description: 'Planned Stripe Subscriptions insertion over 3 execution waves.',
    status: 'Waiting for Input',
    timestamp: '2026-07-21T05:45:00-07:00',
    capsuleId: 'stripe-subscriptions',
    projectId: 'proj-dashboard-v3',
    user: 'Antigravity Codex'
  },
  {
    type: 'verification',
    id: 'act-003',
    title: 'Verification test triggered',
    description: 'Ran "npx tailwindcss-lint check" on core-dashboard-v3 directory.',
    status: 'Successful',
    timestamp: '2026-07-20T09:18:00-07:00',
    capsuleId: 'dark-theme',
    projectId: 'proj-dashboard-v3',
    user: 'VibeCache CI Runner'
  },
  {
    type: 'cliper_sync',
    id: 'act-004',
    title: 'Cliper repo memory refreshed',
    description: 'Scanned 12 subdirectories, indexed 42 exports, updated local dependency graph.',
    status: 'Successful',
    timestamp: '2026-07-21T05:30:00-07:00',
    projectId: 'proj-dashboard-v3',
    user: 'Cliper Crawler'
  },
  {
    type: 'update',
    id: 'act-005',
    title: 'Stripe Subscriptions capsule updated to v4.5.0',
    description: 'Publisher released minor update targeting customer billing portal redirect options.',
    status: 'Successful',
    timestamp: '2026-07-10T11:00:00-07:00',
    capsuleId: 'stripe-subscriptions',
    user: 'SaaS-Accelerators Inc.'
  },
  {
    type: 'review',
    id: 'act-006',
    title: 'Automated review completed',
    description: 'Capsule submission "custom-redis-cache" safety analysis: No severe threats found.',
    status: 'Needs Review',
    timestamp: '2026-07-21T02:15:00-07:00',
    user: 'VibeCache Validator'
  }
];
