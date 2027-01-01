# Hướng Dẫn Nộp 3 Mẫu n8n Miễn Phí Lên Thư Viện Chính Thức n8n.io/creators

> **Tại sao nộp lên `n8n.io/workflows` cực mạnh?** Hàng chục nghìn người dùng n8n tìm mẫu miễn phí mỗi ngày trên trang chủ n8n. Cả 3 mẫu dưới đây đều đã được gắn sẵn ghi chú (Sticky Notes) chuẩn tiêu chuẩn duyệt của n8n, **0 dữ liệu mật**, bấm chạy ra kết quả ngay, và dẫn khéo người dùng về **3 gói VIP Gumroad ($19 / $29 / $19)** + **Apify Store**.

Đăng ký 1 lần tại: **https://n8n.io/creators/** (nhập vào n8n bản Cloud miễn phí hoặc n8n cục bộ rồi xuất bản lên Creator Hub).

---

## Mẫu 1 — `01-ai-tech-disclosed-salaries-daily-tracker-n8n.json`
- **Title:** `Daily AI & Tech Disclosed Salaries Tracker ($180K+ Roles via Official ATS APIs)`
- **Categories:** `HR & Recruiting`, `Data & Analytics`, `AI`
- **Short Summary:**
  > Automatically pulls live employer-disclosed USD salaries (>= $180K) directly from official Ashby & Greenhouse JSON APIs (OpenAI, Perplexity, Cohere, Harvey, Ramp, Linear) with zero browser scraping and formats a daily Slack/Telegram digest.
- **How it works (paste into description):**
  > This workflow runs every morning at 08:30, queries official public ATS JSON feeds for high-growth AI & Fintech companies, filters roles with employer-disclosed salaries >= $180,000 USD, sorts by max compensation, and formats a clean digest ready for Slack, Telegram, or Google Sheets. No headless browser or proxies required.

---

## Mẫu 2 — `02-shopify-1star-competitor-churn-radar-n8n.json`
- **Title:** `Weekly Shopify App 1-Star Competitor Churn & Micro-SaaS Opportunity Radar`
- **Categories:** `E-commerce`, `Marketing`, `Product Research`
- **Short Summary:**
  > Monitors 1-star and 2-star reviews on top Shopify apps (Klaviyo, AfterShip, Appstle, PageFly), auto-classifies support failures, billing shocks, and churn signals, and ranks weekly Micro-SaaS wedge opportunities.
- **How it works (paste into description):**
  > Every Monday at 09:00, this workflow calls the zero-browser Shopify App Store Reviews Actor on Apify (fits within Apify's $5/month free tier), pulls fresh 1-2 star merchant reviews, counts support failures, billing shocks, and active churn risks per app, and outputs a ranked opportunity digest.

---

## Mẫu 3 — `03-live-sec-form4-and-prediction-markets-digest-n8n.json`
- **Title:** `Zero-Key Morning Finance Digest: SEC Form 4 Insiders + Polymarket & Kalshi Odds`
- **Categories:** `Finance`, `News & Research`, `AI`
- **Short Summary:**
  > Pulls live SEC EDGAR Form 4 executive insider filings (NVDA, AAPL, TSLA) and Polymarket + Kalshi live prediction market probabilities in parallel (<100ms, zero API keys needed) into a morning briefing.
- **How it works (paste into description):**
  > Runs daily at 08:00 and triggers two parallel sub-100ms zero-browser HTTP feeds: official SEC EDGAR Form 4 insider filings and live Polymarket + Kalshi prediction market probabilities. Merges both streams and builds a ready-to-send morning digest for Telegram, Discord, or Email.
