# FastData API — Zero-Browser MCP Servers & n8n Automation Kits

[![Apify Store](https://img.shields.io/badge/Apify_Store-fastdata--api-00C26E?style=flat-square)](https://apify.com/fastdata-api) [![MCP](https://img.shields.io/badge/Protocol-MCP_Streamable_HTTP-6366F1?style=flat-square)](#connect-to-claude-desktop-cursor-or-vs-code-mcp) [![n8n](https://img.shields.io/badge/n8n-5_Ready_Templates-FF6D5A?style=flat-square)](#ready-to-import-n8n-workflow-templates) [![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](./LICENSE)
[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-canhdinh484-afk-fastdata-api-mcp-n8n-kits-cc01c454/badge.svg)](https://www.tensorblock.co/mcp/servers/github-canhdinh484-afk-fastdata-api-mcp-n8n-kits-cc01c454)


Ready-to-import **n8n workflow templates** and **remote Standby MCP Server configs** for **Claude Desktop, Cursor, VS Code, Windsurf, and n8n AI Agents** — powered by pure-HTTP, zero-browser JSON/XML data pipelines (`256 MB` RAM, sub-second response times, Pay-Per-Event pricing with up to **30% Apify Store subscriber discounts**).

> **Zero-browser advantage:** No brittle headless Chrome selectors, no residential proxy burn, and built-in **Delta Monitoring** so daily n8n schedules only pay for brand-new records.

---

## 5 Live Remote MCP Servers & Data APIs (20 Live MCP Tools)

| # | Server / Actor | What It Extracts | Base Price (PPE) | Live MCP Endpoint | Apify Store |
|---|----------------|------------------|------------------|-------------------|-------------|
| 1 | **ATS Jobs & Hiring Signals** | Greenhouse, Ashby (salaries), Lever, SmartRecruiters, Recruitee, Personio (US+EU) + Delta | `$1.20 / 1K` jobs | `https://fastdata-api--ats-career-jobs-api-mcp.apify.actor/mcp` | [Open](https://apify.com/fastdata-api/ats-career-jobs-api-mcp) |
| 2 | **Shopify App Store & 1-Star Pain-Point Reviews** | App metadata, Built for Shopify badges + 7-category SaaS churn & billing-shock classifier | `$2.50 / 1K` apps · `$0.80 / 1K` reviews | `https://fastdata-api--shopify-appstore-reviews-mcp.apify.actor/mcp` | [Open](https://apify.com/fastdata-api/shopify-appstore-reviews-mcp) |
| 3 | **UK Companies House & France SIRENE** | Official UK CRN + live officers/directors & France SIREN/SIRET + `dirigeants` & financials | `$1.80 / 1K` companies | `https://fastdata-api--eu-companies-registry-uk-fr-mcp.apify.actor/mcp` | [Open](https://apify.com/fastdata-api/eu-companies-registry-uk-fr-mcp) |
| 4 | **US SAM.gov, EU TED v3 & UK Find a Tender** | Unified government RFPs & contracts with automatic EUR/GBP → USD normalization + Delta | `$1.80 / 1K` tenders | `https://fastdata-api--gov-tenders-eu-uk-us-mcp.apify.actor/mcp` | [Open](https://apify.com/fastdata-api/gov-tenders-eu-uk-us-mcp) |
| 5 | **Sports Betting Odds, NBA & NFL Scores** | Live DraftKings spreads, O/U totals, moneylines, scores, standings & injury news (15 leagues) | `$1.20 / 1K` rows | `https://fastdata-api--espn-sports-odds-api-mcp.apify.actor/mcp` | [Open](https://apify.com/fastdata-api/espn-sports-odds-api-mcp) |

*(Every Apify account includes **$5/month in free credit** to test all 5 servers and MCP tools immediately.)*

---

## Connect to Claude Desktop, Cursor, or VS Code (MCP)

### Option A: Direct Remote Streamable HTTP (Fastest — Zero Install)
Copy any or all 5 remote Streamable HTTP servers from [`mcp-configs/claude-desktop-config.json`](./mcp-configs/claude-desktop-config.json) (replace `YOUR_APIFY_TOKEN` from [Apify Console → Integrations](https://console.apify.com/settings/integrations)):

```json
{
  "mcpServers": {
    "fastdata-ats-jobs": {
      "url": "https://fastdata-api--ats-career-jobs-api-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    },
    "fastdata-shopify-intel": {
      "url": "https://fastdata-api--shopify-appstore-reviews-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    },
    "fastdata-eu-companies": {
      "url": "https://fastdata-api--eu-companies-registry-uk-fr-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    },
    "fastdata-gov-tenders": {
      "url": "https://fastdata-api--gov-tenders-eu-uk-us-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    },
    "fastdata-sports-odds": {
      "url": "https://fastdata-api--espn-sports-odds-api-mcp.apify.actor/mcp",
      "headers": {
        "Authorization": "Bearer YOUR_APIFY_TOKEN"
      }
    }
  }
}
```

### Option B: Unified Local Stdio / Docker MCP Bridge (All 20 Tools in 1 Server)
Zero-dependency Node.js 20+ stdio server (`src/index.mjs`) + `Dockerfile` + `smithery.yaml` exposing all 20 live tools under one server:

```bash
docker build -t fastdata-api-mcp .
docker run -i --rm -e APIFY_TOKEN="YOUR_APIFY_TOKEN" fastdata-api-mcp
```

### Live MCP Tools Available Out of the Box
- **ATS Jobs (4 tools):** `search_ats_jobs`, `get_company_jobs`, `detect_company_ats`, `get_hiring_signals`
- **Shopify Intel (4 tools):** `search_shopify_apps`, `get_shopify_app_details`, `hunt_shopify_app_reviews`, `analyze_shopify_app_pain_points`
- **EU Companies (4 tools):** `search_eu_companies`, `lookup_uk_company`, `lookup_french_company`, `find_new_uk_companies`
- **Gov Tenders (4 tools):** `search_gov_tenders`, `get_eu_ted_tenders`, `get_uk_find_a_tender`, `get_us_sam_contracts`
- **Sports Odds (4 tools):** `get_live_scoreboard_and_odds`, `get_league_standings`, `get_sports_news`, `list_supported_leagues`

---

## Free Sample Benchmark Datasets (Pulled Dec 30, 2026)

| Dataset | Highlights | File |
|---------|------------|------|
| **AI & DevTools Disclosed Salaries (60 roles)** | OpenAI (`$248K–$316K` avg, max `$515K`), Perplexity (max `$485K`), Ramp, Notion via Ashby | [`ai-devtools-disclosed-salaries-2026.csv`](./datasets/ai-devtools-disclosed-salaries-2026.csv) |
| **Shopify Subscription Apps 1-Star Churn Audit** | Categorized 1-star merchant excerpts across Appstle, Seal & Loop (77.5% support, 47.5% billing) | [`shopify-subscriptions-1star-pain-points-2026.csv`](./datasets/shopify-subscriptions-1star-pain-points-2026.csv) |
| **Active GovCon Software/Cloud RFPs (30 tenders)** | Live US SAM.gov & UK Find a Tender IT procurement notices normalized to USD | [`active-gov-software-rfps-2026.csv`](./datasets/active-gov-software-rfps-2026.csv) |

---

## Ready-to-Import n8n Workflow Templates

Download any JSON file below and import directly in n8n (**Workflows → Import from File**):

| Template | Use Case | Schedule | File |
|----------|----------|----------|------|
| **B2B ATS Hiring Signals Monitor** | New jobs across Greenhouse, Ashby, Lever, Personio → Google Sheets + Telegram | Weekdays 08:00 | [`01-ats-hiring-alerts.json`](./n8n-templates/01-ats-hiring-alerts.json) |
| **GovCon RFP Bid Alerts (US/EU/UK)** | New SAM.gov, EU TED v3 & UK Find a Tender IT/Cloud RFPs → Sheets + Telegram | Weekdays 08:00 | [`02-gov-tenders-alerts.json`](./n8n-templates/02-gov-tenders-alerts.json) |
| **UK & France B2B Lead Harvester** | New UK Companies House & France SIRENE firms + directors → Sheets + Telegram | Mondays 08:30 | [`03-eu-companies-leads.json`](./n8n-templates/03-eu-companies-leads.json) |
| **Shopify 1-Star Churn Hunter** | Weekly 1-star competitor reviews tagged by billing shock & switches → Sheets + Telegram | Mondays 09:00 | [`04-shopify-1star-pain-points.json`](./n8n-templates/04-shopify-1star-pain-points.json) |
| **Daily NBA/NFL/EPL DraftKings Slate** | Daily games with spreads, O/U totals & moneylines → Telegram/Discord | Daily 16:00 | [`05-nba-nfl-draftkings-odds.json`](./n8n-templates/05-nba-nfl-draftkings-odds.json) |

---

## Quick REST API Call (cURL)

```bash
curl -s -X POST "https://api.apify.com/v2/acts/fastdata-api~ats-career-jobs-api-mcp/run-sync-get-dataset-items?token=YOUR_APIFY_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"targets":["ashby:linear","greenhouse:vercel"],"maxJobs":10,"includeDescription":false}'
```

---

## Feature Requests & Support
Want a new ATS platform, European business registry, or n8n workflow template added? Open an Issue in this repository or on our [Apify Store profile](https://apify.com/fastdata-api).
