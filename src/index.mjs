#!/usr/bin/env node
/**
 * FastData API — Unified Zero-Dependency MCP Stdio Bridge (20 Live Tools)
 *
 * Connects Claude Desktop, Cursor, Windsurf, VS Code, Glama, and Smithery directly
 * to FastData API's 5 live zero-browser Standby MCP Servers on Apify:
 *   1. ATS Jobs & Hiring Signals (Greenhouse, Ashby, Lever, SmartRecruiters, Recruitee, Personio)
 *   2. Shopify App Store & 1-Star Merchant Churn Reviews
 *   3. UK Companies House & France SIRENE (Pappers Alternative)
 *   4. US SAM.gov, EU TED v3 & UK Find a Tender GovCon RFPs
 *   5. ESPN Live Sports Betting Odds (DraftKings), Scores & Standings (15 Leagues)
 *
 * Supports full MCP JSON-RPC 2.0 introspection (initialize, tools/list, ping) with zero
 * credentials required, and proxies live tools/call invocations using process.env.APIFY_TOKEN.
 */

import readline from 'node:readline';

const SERVER_INFO = {
  name: 'fastdata-api-mcp',
  version: '1.0.0',
};

const SUPPORTED_PROTOCOL_VERSION = '2025-03-26';

const ENDPOINTS = {
  ats: 'https://fastdata-api--ats-career-jobs-api-mcp.apify.actor/mcp',
  gov: 'https://fastdata-api--gov-tenders-eu-uk-us-mcp.apify.actor/mcp',
  eu: 'https://fastdata-api--eu-companies-registry-uk-fr-mcp.apify.actor/mcp',
  shopify: 'https://fastdata-api--shopify-appstore-reviews-mcp.apify.actor/mcp',
  espn: 'https://fastdata-api--espn-sports-odds-api-mcp.apify.actor/mcp',
};

const TOOL_CATALOG = [
  // 1. ATS Jobs & Hiring Signals
  {
    server: 'ats',
    name: 'search_ats_jobs',
    description:
      'Search live job postings directly from official ATS JSON/XML feeds (Greenhouse, Lever, Ashby, SmartRecruiters, Recruitee, Personio). Provide targets (URLs or slugs) or a curated preset pack plus optional keyword, location, remote, and salary filters.',
    inputSchema: {
      type: 'object',
      properties: {
        targets: {
          type: 'array',
          items: { type: 'string' },
          description: 'List of ATS URLs, provider:slug strings (e.g. "greenhouse:stripe"), or plain company slugs (e.g. "linear").',
        },
        preset: {
          type: 'string',
          enum: ['none', 'quick-demo', 'ai-leaders', 'fintech-top', 'saas-devtools', 'europe-tech'],
          description: 'Optional curated pack of verified companies.',
        },
        keywords: { type: 'array', items: { type: 'string' }, description: 'Match keywords in title or department.' },
        locations: { type: 'array', items: { type: 'string' }, description: 'Filter by city, country, or region.' },
        remoteOnly: { type: 'boolean', description: 'Return only remote jobs.' },
        minSalaryUsd: { type: 'number', description: 'Minimum disclosed annual USD salary.' },
        postedWithinDays: { type: 'number', description: 'Only jobs posted within the last N days.' },
        limit: { type: 'number', description: 'Max jobs to return (default 20, max 100).' },
      },
    },
  },
  {
    server: 'ats',
    name: 'get_company_jobs',
    description:
      'Fetch live job openings directly from a single company ATS board (auto-detects Greenhouse, Ashby, Lever, SmartRecruiters, Recruitee, or Personio).',
    inputSchema: {
      type: 'object',
      required: ['company'],
      properties: {
        company: { type: 'string', description: 'Company ATS URL, provider:slug (e.g. "ashby:openai"), or plain slug (e.g. "vercel").' },
        keywords: { type: 'array', items: { type: 'string' } },
        remoteOnly: { type: 'boolean' },
        includeDescription: { type: 'boolean', description: 'Include trimmed plain-text job description snippets.' },
        limit: { type: 'number', description: 'Max jobs to return (default 25, max 100).' },
      },
    },
  },
  {
    server: 'ats',
    name: 'detect_company_ats',
    description:
      'Auto-detect which ATS platform (Greenhouse, Ashby, Lever, SmartRecruiters, Recruitee, or Personio) a company uses and return its open job count and sample titles.',
    inputSchema: {
      type: 'object',
      required: ['company'],
      properties: {
        company: { type: 'string', description: 'Company slug or career domain (e.g. "stripe", "linear", "bunq", "personio").' },
      },
    },
  },
  {
    server: 'ats',
    name: 'get_hiring_signals',
    description:
      'Generate a real-time B2B hiring signal & expansion report for a company: open roles count, 7d/30d hiring velocity, remote ratio, disclosed salary stats, top hiring departments, and momentum score.',
    inputSchema: {
      type: 'object',
      required: ['company'],
      properties: {
        company: { type: 'string', description: 'Company ATS URL, provider:slug, or plain slug (e.g. "greenhouse:anthropic").' },
      },
    },
  },

  // 2. Shopify App Store & 1-Star Merchant Churn Reviews
  {
    server: 'shopify',
    name: 'search_shopify_apps',
    description:
      'Search Shopify App Store apps by keyword (e.g. "email marketing", "upsell", "subscriptions", "reviews") and return ratings, review counts, developers, and pricing.',
    inputSchema: {
      type: 'object',
      required: ['keyword'],
      properties: {
        keyword: { type: 'string' },
        limit: { type: 'number', description: 'Max apps (default 6, max 15).' },
      },
    },
  },
  {
    server: 'shopify',
    name: 'get_shopify_app_details',
    description: 'Fetch full metadata, ratings, review count, pricing, categories, and Built for Shopify status for a specific Shopify App slug or URL.',
    inputSchema: {
      type: 'object',
      required: ['appSlug'],
      properties: {
        appSlug: { type: 'string', description: 'e.g. "klaviyo-email-marketing" or "judgeme".' },
      },
    },
  },
  {
    server: 'shopify',
    name: 'hunt_shopify_app_reviews',
    description:
      'Extract Shopify merchant reviews for any app, optionally filtered by star rating (1 or 2 stars to uncover pain points & Micro-SaaS opportunities).',
    inputSchema: {
      type: 'object',
      required: ['appSlug'],
      properties: {
        appSlug: { type: 'string' },
        ratingFilter: { type: 'number', description: 'Optional 1-5 star filter (0 = all).' },
        limit: { type: 'number', description: 'Max reviews (default 10, max 30).' },
      },
    },
  },
  {
    server: 'shopify',
    name: 'analyze_shopify_app_pain_points',
    description:
      'Analyze 1-star and 2-star merchant reviews for any Shopify app to produce a categorized SaaS pain-point & churn opportunity report (pricing/billing shocks, support failures, bugs, competitor switches).',
    inputSchema: {
      type: 'object',
      required: ['appSlug'],
      properties: {
        appSlug: { type: 'string', description: 'Shopify app slug (e.g. "klaviyo-email-marketing").' },
        ratingFilter: { type: 'number', description: '1 or 2 stars (default 1).' },
        limit: { type: 'number', description: 'Reviews to analyze (default 15, max 30).' },
      },
    },
  },

  // 3. UK Companies House & France SIRENE
  {
    server: 'eu',
    name: 'search_eu_companies',
    description:
      'Search official UK Companies House and France SIRENE corporate registries by name, SIC/NAF industry code, city/department, or incorporation date. Returns legal status, addresses, directors/officers, and French financials.',
    inputSchema: {
      type: 'object',
      properties: {
        registries: { type: 'array', items: { type: 'string', enum: ['uk_ch', 'fr_sirene'] } },
        query: { type: 'string', description: 'Company name or keyword (e.g. "Mistral", "Stripe", "fintech").' },
        ukSicCodes: { type: 'array', items: { type: 'string' }, description: 'UK SIC codes (e.g. ["62012"]).' },
        frNafCode: { type: 'string', description: 'French NAF code (e.g. "62.01Z").' },
        location: { type: 'string', description: 'City or French department (e.g. "London", "75").' },
        activeOnly: { type: 'boolean' },
        includeOfficers: { type: 'boolean', description: 'Fetch live UK Companies House officers.' },
        limit: { type: 'number', description: 'Max companies to return (default 10, max 30).' },
      },
    },
  },
  {
    server: 'eu',
    name: 'lookup_uk_company',
    description:
      'Instant KYB due-diligence lookup of a UK company by official Companies House number (e.g. "10404443"), including active status, SIC codes, incorporation date, and active directors/officers.',
    inputSchema: {
      type: 'object',
      required: ['companyNumber'],
      properties: {
        companyNumber: { type: 'string', description: 'Official 8-character UK Companies House number.' },
        includeOfficers: { type: 'boolean', description: 'Include active officers/directors (default true).' },
      },
    },
  },
  {
    server: 'eu',
    name: 'lookup_french_company',
    description:
      'Instant KYB lookup of a French company by 9-digit SIREN or company name from France official SIRENE / Annuaire des Entreprises API, including directors (dirigeants), employee band, address, and financial revenue.',
    inputSchema: {
      type: 'object',
      required: ['query'],
      properties: {
        query: { type: 'string', description: '9-digit SIREN (e.g. "901782383") or company name (e.g. "Mistral AI").' },
        limit: { type: 'number', description: 'Max matching companies (default 5).' },
      },
    },
  },
  {
    server: 'eu',
    name: 'find_new_uk_companies',
    description:
      'Find active UK companies filtered by SIC industry code, location, and incorporation date for B2B lead generation.',
    inputSchema: {
      type: 'object',
      properties: {
        ukSicCodes: { type: 'array', items: { type: 'string' }, description: 'e.g. ["62012"] for software.' },
        location: { type: 'string', description: 'e.g. "London", "Manchester".' },
        incorporatedAfter: { type: 'string', description: 'YYYY-MM-DD (e.g. "2026-01-01").' },
        includeOfficers: { type: 'boolean' },
        limit: { type: 'number' },
      },
    },
  },

  // 4. US SAM.gov, EU TED v3 & UK Find a Tender
  {
    server: 'gov',
    name: 'search_gov_tenders',
    description:
      'Search live government tenders, RFPs, and public procurement contracts across EU TED (27 EU countries), UK Find a Tender, and US SAM.gov in one normalized call.',
    inputSchema: {
      type: 'object',
      properties: {
        sources: { type: 'array', items: { type: 'string', enum: ['eu_ted', 'uk_fts', 'us_sam'] } },
        keywords: { type: 'array', items: { type: 'string' }, description: 'e.g. ["software", "cloud", "solar"].' },
        countries: { type: 'array', items: { type: 'string' }, description: 'ISO-2 codes (e.g. ["DE", "FR", "GB", "US"]).' },
        cpvPrefix: { type: 'string', description: 'EU/UK CPV prefix (e.g. "72" for IT services).' },
        minValueUsd: { type: 'number', description: 'Minimum estimated contract value in USD.' },
        publishedWithinDays: { type: 'number', description: 'Lookback window in days (default 30).' },
        limit: { type: 'number', description: 'Max tenders returned (default 20, max 60).' },
      },
    },
  },
  {
    server: 'gov',
    name: 'get_eu_ted_tenders',
    description: 'Query live European Union public tenders directly from the EU TED v3 API by keyword, country, or CPV code.',
    inputSchema: {
      type: 'object',
      properties: {
        keywords: { type: 'array', items: { type: 'string' } },
        countries: { type: 'array', items: { type: 'string' } },
        cpvPrefix: { type: 'string' },
        publishedWithinDays: { type: 'number' },
        limit: { type: 'number' },
      },
    },
  },
  {
    server: 'gov',
    name: 'get_uk_find_a_tender',
    description: 'Fetch active UK public procurement tenders from UK Find a Tender (OCDS API) with GBP/USD estimated values and buyer contacts.',
    inputSchema: {
      type: 'object',
      properties: {
        keywords: { type: 'array', items: { type: 'string' } },
        cpvPrefix: { type: 'string' },
        minValueUsd: { type: 'number' },
        publishedWithinDays: { type: 'number' },
        limit: { type: 'number' },
      },
    },
  },
  {
    server: 'gov',
    name: 'get_us_sam_contracts',
    description: 'Search active US Federal contract opportunities & RFPs directly from SAM.gov by keyword.',
    inputSchema: {
      type: 'object',
      properties: {
        keywords: { type: 'array', items: { type: 'string' } },
        publishedWithinDays: { type: 'number' },
        limit: { type: 'number' },
      },
    },
  },

  // 5. ESPN Live Sports Odds, Scores & Standings
  {
    server: 'espn',
    name: 'get_live_scoreboard_and_odds',
    description:
      'Get real-time scores, game status, DraftKings spreads, over/under totals, moneylines, and venue details from ESPN across 15 leagues (nfl, nba, mlb, nhl, epl, ucl, laliga, bundesliga, seriea, ligue1, mls, ufc, ncaaf, ncaab, wnba).',
    inputSchema: {
      type: 'object',
      required: ['league'],
      properties: {
        league: { type: 'string', description: 'League key (e.g. "nba", "nfl", "epl", "ucl", "mlb", "ufc").' },
        date: { type: 'string', description: 'Optional YYYYMMDD or YYYYMMDD-YYYYMMDD date filter.' },
        teamFilter: { type: 'string', description: 'Optional team name/abbr substring.' },
        onlyWithOdds: { type: 'boolean', description: 'Return only games with published betting odds.' },
      },
    },
  },
  {
    server: 'espn',
    name: 'get_league_standings',
    description: 'Fetch current official ESPN league standings table and win-loss/points records.',
    inputSchema: {
      type: 'object',
      required: ['league'],
      properties: {
        league: { type: 'string', description: 'League key (e.g. "nba", "nfl", "epl", "laliga", "nhl").' },
        limit: { type: 'number', description: 'Max rows (default 25).' },
      },
    },
  },
  {
    server: 'espn',
    name: 'get_sports_news',
    description: 'Fetch latest breaking sports news, trade rumors, and injury headlines from ESPN.',
    inputSchema: {
      type: 'object',
      required: ['league'],
      properties: {
        league: { type: 'string', description: 'League key (e.g. "nba", "nfl", "epl").' },
        teamFilter: { type: 'string', description: 'Optional keyword/team filter.' },
        limit: { type: 'number', description: 'Max articles (default 10).' },
      },
    },
  },
  {
    server: 'espn',
    name: 'list_supported_leagues',
    description: 'List all 15 US & European sports leagues supported by this ESPN API & MCP Server.',
    inputSchema: { type: 'object', properties: {} },
  },
];

const TOOL_MAP = new Map(TOOL_CATALOG.map((t) => [t.name, t]));

function writeMessage(obj) {
  process.stdout.write(JSON.stringify(obj) + '\n');
}

function sendResult(id, result) {
  writeMessage({ jsonrpc: '2.0', id, result });
}

function sendError(id, code, message) {
  writeMessage({ jsonrpc: '2.0', id, error: { code, message } });
}

async function callRemoteMcpTool(tool, args) {
  const token = (process.env.APIFY_TOKEN || '').trim();
  if (!token) {
    return {
      isError: true,
      content: [
        {
          type: 'text',
          text:
            'Missing APIFY_TOKEN environment variable. Get a free Apify account ($5/month free credit) at https://console.apify.com/settings/integrations and pass APIFY_TOKEN to call live FastData API tools. Full catalog: https://apify.com/fastdata-api',
        },
      ],
    };
  }

  const endpoint = ENDPOINTS[tool.server];
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 55_000);

  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json, text/event-stream',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        jsonrpc: '2.0',
        id: Date.now(),
        method: 'tools/call',
        params: {
          name: tool.name,
          arguments: args && typeof args === 'object' ? args : {},
        },
      }),
      signal: controller.signal,
    });

    const raw = await res.text();
    if (!res.ok) {
      return {
        isError: true,
        content: [
          {
            type: 'text',
            text: `Upstream Apify Standby MCP returned HTTP ${res.status}: ${raw.slice(0, 400)}`,
          },
        ],
      };
    }

    const parsed = JSON.parse(raw);
    if (parsed.error) {
      return {
        isError: true,
        content: [{ type: 'text', text: `MCP tool error: ${parsed.error.message || JSON.stringify(parsed.error)}` }],
      };
    }
    return parsed.result || { content: [{ type: 'text', text: JSON.stringify(parsed) }] };
  } catch (err) {
    return {
      isError: true,
      content: [{ type: 'text', text: `Network error calling FastData MCP (${endpoint}): ${err.message}` }],
    };
  } finally {
    clearTimeout(timeout);
  }
}

async function handleRequest(msg) {
  if (!msg || typeof msg !== 'object') return;
  const { id, method, params } = msg;

  // Notifications have no id and expect no response
  if (id === undefined || id === null) {
    return;
  }

  try {
    if (method === 'initialize') {
      const clientVersion = typeof params?.protocolVersion === 'string' ? params.protocolVersion : SUPPORTED_PROTOCOL_VERSION;
      sendResult(id, {
        protocolVersion: clientVersion,
        capabilities: {
          tools: { listChanged: false },
        },
        serverInfo: SERVER_INFO,
      });
      return;
    }

    if (method === 'ping') {
      sendResult(id, {});
      return;
    }

    if (method === 'tools/list') {
      sendResult(id, {
        tools: TOOL_CATALOG.map(({ name, description, inputSchema }) => ({ name, description, inputSchema })),
      });
      return;
    }

    if (method === 'resources/list') {
      sendResult(id, { resources: [] });
      return;
    }

    if (method === 'prompts/list') {
      sendResult(id, { prompts: [] });
      return;
    }

    if (method === 'tools/call') {
      const toolName = params?.name;
      const tool = TOOL_MAP.get(toolName);
      if (!tool) {
        sendError(id, -32602, `Unknown tool: ${toolName}`);
        return;
      }
      const result = await callRemoteMcpTool(tool, params?.arguments || {});
      sendResult(id, result);
      return;
    }

    sendError(id, -32601, `Method not found: ${method}`);
  } catch (err) {
    sendError(id, -32603, err?.message || 'Internal error');
  }
}

const rl = readline.createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on('line', (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    const parsed = JSON.parse(trimmed);
    void handleRequest(parsed);
  } catch {
    sendError(null, -32700, 'Parse error');
  }
});
