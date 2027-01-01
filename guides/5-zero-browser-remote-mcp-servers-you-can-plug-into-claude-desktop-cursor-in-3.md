# 5 Zero-Browser Remote MCP Servers You Can Plug Into Claude Desktop & Cursor in 30 Seconds (20 Live Tools)

> **Live Web Version & Interactive API Playground:** [https://fastdata-rapidapi-hub.fastdata-api.workers.dev/blog/5-zero-browser-remote-mcp-servers-you-can-plug-into-claude-desktop-cursor-in-3](https://fastdata-rapidapi-hub.fastdata-api.workers.dev/blog/5-zero-browser-remote-mcp-servers-you-can-plug-into-claude-desktop-cursor-in-3)
> **VIP Automation Pack ($19):** [8 Production n8n B2B Data & AI MCP Blueprints + 15 Claude/Cursor Prompts](https://canhdinh.gumroad.com/l/n8n-b2b-data-mcp-blueprints)
> **5 Live Remote MCP Servers ($5/mo Free Credit):** [apify.com/fastdata-api](https://apify.com/fastdata-api)

---

Most MCP servers that pull live web data spawn a local headless browser — eating 2 GB of RAM and timing out mid-conversation in Claude Desktop or Cursor.

We took the opposite approach: **pure-HTTP official JSON/XML APIs** wrapped as **5 zero-browser Streamable HTTP Standby MCP servers** (plus a zero-dependency stdio/Docker bridge exposing all **20 tools** from one config).

---

## All 5 Remote MCP Servers (20 Live Tools)

| MCP Server | What Your AI Agent Can Query Live | Tools |
|---|---|---|
| **1. ATS Jobs & Disclosed Salaries** | Greenhouse, Ashby, Lever, SmartRecruiters, Recruitee, Personio | `search_ats_jobs`, `get_company_jobs`, `detect_company_ats`, `get_hiring_signals` |
| **2. Shopify App Store Churn Intel** | App profiles, Built for Shopify badges, 1-2 star pain-point breakdowns | `search_shopify_apps`, `get_shopify_app_details`, `hunt_shopify_app_reviews`, `analyze_shopify_app_pain_points` |
| **3. UK Companies House & France SIRENE** | Official UK CRN + directors & France SIREN/SIRET + `dirigeants` & revenue | `search_eu_companies`, `lookup_uk_company`, `lookup_french_company`, `find_new_uk_companies` |
| **4. US SAM.gov, EU TED & UK Tenders** | Active public procurement RFPs normalized into USD | `search_gov_tenders`, `get_eu_ted_tenders`, `get_uk_find_a_tender`, `get_us_sam_contracts` |
| **5. ESPN Sports Odds & Live Scores** | DraftKings spreads, O/U totals, moneylines & standings (15 leagues) | `get_live_scoreboard_and_odds`, `get_league_standings`, `get_sports_news`, `list_supported_leagues` |

---

## 30-Second Setup (Claude Desktop / Cursor / VS Code)

Grab a free Apify API token (`$5/month` free credit included) at [Apify Console → Integrations](https://console.apify.com/settings/integrations) and drop the remote endpoints straight into your MCP config:

```json
{
  "mcpServers": {
    "fastdata-ats-jobs": {
      "url": "https://fastdata-api--ats-career-jobs-api-mcp.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    },
    "fastdata-shopify-intel": {
      "url": "https://fastdata-api--shopify-appstore-reviews-mcp.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    },
    "fastdata-sports-odds": {
      "url": "https://fastdata-api--espn-sports-odds-api-mcp.apify.actor/mcp",
      "headers": { "Authorization": "Bearer YOUR_APIFY_TOKEN" }
    }
  }
}
```

### 3 Real Prompts to Try Right Away
- *"Compare disclosed engineering salaries at OpenAI, Perplexity, and Ramp using `search_ats_jobs`."*
- *"Pull the last 15 1-star reviews for `klaviyo-email-marketing` and summarize the top billing-shock complaints."*
- *"Show tonight's NBA games with DraftKings spreads and over/under totals."*

👉 **[Browse All 5 MCP Servers on Apify Store](https://apify.com/fastdata-api)**
📦 **[Full Configs, Docker Stdio Bridge & 5 Free n8n Templates on GitHub](https://github.com/canhdinh484-afk/fastdata-api-mcp-n8n-kits)**

> **Want all 5 production B2B n8n blueprints & 20-tool MCP quickstart bundle ready to import?** Grab the **[8 Production n8n + MCP Blueprints VIP Pack](https://canhdinh.gumroad.com/l/n8n-b2b-data-mcp-blueprints)** on Gumroad.

---

### Explore More Zero-Browser Datasets & APIs
- **Live Edge API Playground (<100ms):** [https://fastdata-rapidapi-hub.fastdata-api.workers.dev/](https://fastdata-rapidapi-hub.fastdata-api.workers.dev/)
- **All Research Reports & RSS Feed:** [https://fastdata-rapidapi-hub.fastdata-api.workers.dev/blog](https://fastdata-rapidapi-hub.fastdata-api.workers.dev/blog) · [RSS 2.0](https://fastdata-rapidapi-hub.fastdata-api.workers.dev/rss.xml)
- **Commercial CSV/JSON Vaults (Gumroad):** [AI Salaries ($19)](https://canhdinh.gumroad.com/l/ai-tech-disclosed-salaries-2026) · [Shopify 1-Star Churn ($29)](https://canhdinh.gumroad.com/l/hopify-1star-churn-microsaas-vault-2026) · [8 VIP n8n Blueprints ($19)](https://canhdinh.gumroad.com/l/n8n-b2b-data-mcp-blueprints)
