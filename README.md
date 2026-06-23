# 📰 LLMs.txt AI Inspector (News & Blog Edition)

A premium validation utility and specification optimized for News Portals, Online Magazines, and Blogs. This tool formats and audits your website's `/llms.txt` file to serve as a high-fidelity context map for AI Search Engines (Perplexity, ChatGPT Search, Gemini) and AI Synthesis Agents.

```
graph TD
    A[News or Blog Site] -->|Exposes /llms.txt| B[/llms.txt Context Map/]
    C[AI Search & Synthesis Agents] -->|Crawls Clean Markdown| B
    D[LLMs.txt AI Inspector] -->|Audits & Validates Schema| B
    E[High-Quality AI Search Visibility] -->|Result of Optimized Context| C
```

---

## 💡 Why Media & Editorial Sites Need `llms.txt`
News websites and blogs are heavily filled with dynamic widgets, programmatic advertisements, social media comments, tracking scripts, and infinite-scrolling feeds. When AI crawlers parse these pages, this clutter causes AI summaries to hallucinate publishing dates, mix up authors, or quote comments as news content.

A publication `/llms.txt` acts as an extremely clean, lightweight, highly structured Markdown map that gives AI agents immediate, high-fidelity context about your brand, sections, featured/pillar articles, authors, and policies.

---

## 📋 The News & Blog `llms.txt` Specification

To achieve full validation, your `/llms.txt` file must be published at your website's root (`https://yourwebsite.com/llms.txt`) and follow this markdown template structure:

```markdown
# Publication Name

> One-paragraph description of the publication's coverage focus, editorial perspective, and target audience.

## About
A detailed paragraph explaining your publication background, founding date, publishing frequency, location, publisher name, and context.

## Categories
- [Politics](https://yourwebsite.com/category/politics): Coverage of governmental policies, elections, and civic updates.
- [Technology](https://yourwebsite.com/category/technology): Updates on hardware, software, AI, and consumer gadgets.

## Featured Articles
- [Article Title](https://yourwebsite.com/news/article-slug): In-depth reporting, editorial piece, or high-impact breaking news.
- [Article Title](https://yourwebsite.com/blog/article-slug): Summary of another prominent blog post.

## Authors
- [Author Name](https://yourwebsite.com/author/john-doe): Profile and articles index of the Lead Editor.
- [Author Name](https://yourwebsite.com/author/jane-smith): Profile and articles index of the Columnist.

## Policies
- [Fact-Checking Policy](https://yourwebsite.com/editorial-guidelines#fact-check): Verification procedures and verification standards.
- [Corrections Policy](https://yourwebsite.com/corrections-policy): Procedures for retracting or updating published statements.
- [Ethics & Standards](https://yourwebsite.com/ethics-standards): Conflict of interest rules and journalistic integrity values.

## Contact
- Email: editor@yourwebsite.com
- Phone: +1-555-555-5555
- Tip Line: tip-line@yourwebsite.com

## sitemap
[Sitemap Index](https://yourwebsite.com/sitemap.xml)
```

---

## 🔍 Using the LLMs.txt AI Inspector

The inspector validates compliance against the 9 major areas of the specification.

- **Bypasses Console Filters:** Uses styled console logs (`%c`) so results are never hidden by active browser warning/error filters.
- **Color-Coded Feedback:** Outputs results instantly with Green (Passed), Orange (Warnings), and Red (Failed Checks).
- **News Pattern Recognition:**
  - Scans for standard category routing paths (`/category/`, `/section/`, `/topic/`, `/tag/`, `/news/`).
  - Scans for author profile pages (`/author/`, `/profile/`, `/writer/`, `/editor/`).
  - Validates presence of crucial editorial rules: Fact-checking, Corrections, and Ethics references.

### Method A: Browser Developer Console (Quick Run)
1. Navigate to your website's `/llms.txt` file (e.g. `https://yourwebsite.com/llms.txt`).
2. Open Developer Tools (F12 or Ctrl+Shift+I / Cmd+Option+I).
3. Select the **Console** tab.
4. Copy the complete code from `LLMs.txt AI Inspector News Blog.js`, paste it into the prompt, and press **Enter**.

### Method B: Install as a Bookmarklet (Audit Any Publication)
Save the script to your browser bookmarks bar to audit any site instantly:
1. Create a new bookmark in your browser.
2. Name it `Inspect News LLMs.txt 📰`.
3. In the **URL / Location** field, paste the following minified bookmarklet code:

```javascript
javascript:(async()=>{console.log("--- LLMS.TXT NEWS & BLOG ANALYZER ---");const e=window.location.origin;let t=e.endsWith("llms.txt")?window.location.href:`${e}/llms.txt`;console.log(` Checking: ${t}...`);try{const o=await fetch(t);if(404===o.status)return void console.log("%c[✗] llms.txt NOT FOUND (404). This site is not optimized for AI Context.","color: #ff4757; font-weight: bold;");if(!o.ok)return void console.log("%c[⚠] Could not access llms.txt. Status: "+o.status,"color: #ffa502; font-weight: bold;");const r=o.headers.get("content-type");if(r&&r.includes("text/html"))return void console.log("%c[✗] llms.txt NOT FOUND (Soft 404). Returned HTML instead of plain text.","color: #ff4757; font-weight: bold;");const s=await o.text(),n=[],c=[],i=[],a=e=>{const t=new RegExp(`^##\\s+${e}\\b[\\s\\S]*?(?=(?:^##?\\s+)|$)`,"mi"),o=s.match(t);return o?o[0]:null},l=s.match(/^#\s+(.+)$/m);l&&l[1].trim()?i.push(`Publication Name H1: Found "# ${l[1].trim()}"`):n.push("Publication Name H1: Missing \"# Publication Name\" heading at the top.");const p=s.match(/^>\s+(.+)$/m);p&&p[1].trim()?i.push(`Description: Found blockquote summary: "${p[1].trim()}"`):n.push("Description: Missing one-paragraph blockquote statement (e.g. \"> News outlet covering...\")");const d=a("About");if(d){d.replace(/^##\s+About\b/i,"").trim().length>20?i.push("About Section: Found \"## About\" with editorial background details."):c.push("About Section: Section found, but details are too short or empty.")}else n.push("About Section: Missing \"## About\" section.");const u=a("Categories")||a("Topics")||a("Sections");if(u){const e=u.match(/\[([^\]]+)\]\(([^)]*\/(category|section|topic|tag|news)\/[^)]*)\)/gi)||[],t=u.match(/\[([^\]]+)\]\(([^)]*)\)/gi)||[];e.length>0?i.push(`Categories: Found section with ${e.length} link(s) matching topic routes.`):t.length>0?c.push("Categories: Found topic links, but they don't use standard route formatting."):c.push("Categories: Section found, but contains no valid markdown links.")}else n.push("Categories: Missing \"## Categories\" or \"## Topics\" section.");const g=a("Featured Articles")||a("Latest Posts")||a("Pillar Content");if(g){(g.match(/\[([^\]]+)\]\(([^)]*)\)/gi)||[]).length>0?i.push("Featured Articles: Found section with post links."):c.push("Featured Articles: Section found, but contains no article links.")}else n.push("Featured Articles: Missing \"## Featured Articles\" section.");const m=a("Authors")||a("Contributors")||a("Editorial Board");if(m){const e=m.match(/\[([^\]]+)\]\(([^)]*\/(author|profile|writer|editor)\/[^)]*)\)/gi)||[],t=m.match(/\[([^\]]+)\]\(([^)]*)\)/gi)||[];e.length>0?i.push(`Authors: Found section with ${e.length} profile links.`):t.length>0?c.push("Authors: Found biography links, but they do not use standard profile paths."):c.push("Authors: Section found, but contains no writer profile links.")}else n.push("Authors: Missing \"## Authors\" or \"## Contributors\" section.");const h=a("Policies")||a("Editorial Policies");if(h){const e=h.match(/\[([^\]]+)\]\(([^)]*)\)/gi)||[],t=/(fact|check)/i.test(h),o=/(correct|retract)/i.test(h),r=/(ethic|standards)/i.test(h);let s=`Policies: Found "## Policies" with ${e.length} links.`;t&&o&&r?i.push(`${s} References to Fact-Checking, Corrections, and Ethics standards are present.`):c.push(`${s} Missing references for: ${[t?"":"Fact-Checking",o?"":"Corrections",r?"":"Ethics/Standards"].filter(Boolean).join(", ")}.`)}else n.push("Policies: Missing \"## Policies\" or \"## Editorial Policies\" section.");const f=a("Contact")||a("Tips")||a("Tip Line");if(f){const e=/Email\s*:\s*\S+/i.test(f)||/\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/i.test(f),t=/Phone\s*:\s*\S+/i.test(f)||/\+?[0-9\s-]{7,20}/.test(f);e&&t?i.push("Contact: Found \"## Contact\" with both Email and Phone details."):c.push(`Contact: Section found, but missing details: ${[e?"":"Email",t?"":"Phone"].filter(Boolean).join(", ")}.`)}else n.push("Contact: Missing \"## Contact\" section.");const v=s.match(/sitemap/i),k=s.match(/sitemap(_index)?\.xml/i)||s.match(/feed/i);v?k?i.push("Sitemap: Found sitemap URL or RSS feed reference."):c.push("Sitemap: Reference found, but does not match standard patterns (sitemap.xml or RSS feeds)."):n.push("Sitemap: Missing \"## sitemap\" section or sitemap reference."),console.log("\n--- INSPECTION RESULTS (News/Blog Spec Validation) ---"),i.length>0&&(console.log(`\n%c[✓] PASSED CHECKS (${i.length}):`,"color: #2ed573; font-weight: bold;"),i.forEach((e=>console.log(" ✓ "+e)))),c.length>0&&(console.log(`\n%c[⚠] WARNINGS (${c.length}):`,"color: #ffa502; font-weight: bold;"),c.forEach((e=>console.log(" ⚠ "+e)))),n.length>0&&(console.log(`\n%c[✗] FAILED CHECKS (${n.length}):`,"color: #ff4757; font-weight: bold;"),n.forEach((e=>console.log(" ✗ "+e)))),console.log("-------------------------------------------"),console.log(" RAW PREVIEW (First 200 chars):"),console.log(s.length>200?s.substring(0,200)+"...":s)}catch(e){console.log("%c[✗] llms.txt NOT FOUND (Network Error or CORS issue): "+e.message,"color: #ff4757; font-weight: bold;")}}})();
```

---

## 📁 Repository Files
- `LLMs.txt AI Inspector News Blog.js` - Main development codebase for the browser utility.
- `README.md` - Documentation and templates.
- `LICENSE` - Open-source MIT License.

---

## 📄 License
This specification and inspector code are licensed under the [MIT License](LICENSE).
