/**
 * LLMs.txt News & Blog AI Inspector
 * 
 * An automated browser developer console utility and bookmarklet designed to audit
 * and validate /llms.txt specifications for News portals, Magazines, and Blogs.
 * 
 * Instructions:
 * 1. Navigate to your website's /llms.txt file (or directly on your homepage).
 * 2. Open Developer Tools Console (F12 or Ctrl+Shift+I / Cmd+Option+I).
 * 3. Paste this script and press Enter.
 */

(async () => {
  'use strict';

  console.log("--- LLMS.TXT NEWS & BLOG ANALYZER ---");
  const origin = window.location.origin;
  let targetUrl = origin.endsWith("llms.txt") ? window.location.href : `${origin}/llms.txt`;
  console.log(`Checking target: ${targetUrl}...`);

  try {
    const response = await fetch(targetUrl);
    
    // Check 404 Status
    if (response.status === 404) {
      return void console.log("%c[✗] llms.txt NOT FOUND (404). This site is not optimized for AI Context.", "color: #ff4757; font-weight: bold;");
    }
    
    // Check Non-OK Status
    if (!response.ok) {
      return void console.log("%c[⚠] Could not access llms.txt. Status: " + response.status, "color: #ffa502; font-weight: bold;");
    }
    
    // Check Soft 404
    const contentType = response.headers.get("content-type");
    if (contentType && contentType.includes("text/html")) {
      return void console.log("%c[✗] llms.txt NOT FOUND (Soft 404). Returned HTML instead of plain text.", "color: #ff4757; font-weight: bold;");
    }

    const content = await response.text();
    const passed = [];
    const warnings = [];
    const failed = [];

    // Helper to get section blocks based on headers
    const getSectionContent = (headerName) => {
      const regex = new RegExp(`^##\\s+${headerName}\\b[\\s\\S]*?(?=(?:^##?\\s+)|$)`, "mi");
      const match = content.match(regex);
      return match ? match[0] : null;
    };

    // 1. Publication Name (H1) Check
    const titleMatch = content.match(/^#\s+(.+)$/m);
    if (titleMatch && titleMatch[1].trim()) {
      passed.push(`Publication Name H1: Found "# ${titleMatch[1].trim()}"`);
    } else {
      failed.push("Publication Name H1: Missing \"# Publication Name\" heading at the top.");
    }

    // 2. Editorial Focus Description Check
    const descMatch = content.match(/^>\s+(.+)$/m);
    if (descMatch && descMatch[1].trim()) {
      passed.push(`Description: Found blockquote summary: "${descMatch[1].trim()}"`);
    } else {
      failed.push("Description: Missing one-paragraph blockquote statement (e.g. \"> News outlet covering...\")");
    }

    // 3. About Section Check (Publisher context, founding year, frequency)
    const aboutBlock = getSectionContent("About");
    if (aboutBlock) {
      const aboutText = aboutBlock.replace(/^##\s+About\b/i, "").trim();
      if (aboutText.length > 20) {
        passed.push("About Section: Found \"## About\" with editorial background details.");
      } else {
        warnings.push("About Section: Section found, but details are too short or empty.");
      }
    } else {
      failed.push("About Section: Missing \"## About\" section.");
    }

    // 4. Categories & Topics Section Check
    const categoriesBlock = getSectionContent("Categories") || getSectionContent("Topics") || getSectionContent("Sections");
    if (categoriesBlock) {
      const genericLinks = categoriesBlock.match(/\[([^\]]+)\]\(([^)]*)\)/gi) || [];
      const routeLinks = categoriesBlock.match(/\[([^\]]+)\]\(([^)]*\/(category|section|topic|tag|news)\/[^)]*)\)/gi) || [];
      
      if (routeLinks.length > 0) {
        passed.push(`Categories: Found section with ${routeLinks.length} link(s) matching topic routes (/category/, /section/, etc.).`);
      } else if (genericLinks.length > 0) {
        warnings.push(`Categories: Found topic links, but they don't use standard route formatting (e.g. /category/ or /section/).`);
      } else {
        warnings.push("Categories: Section found, but contains no valid markdown links.");
      }
    } else {
      failed.push("Categories: Missing \"## Categories\" or \"## Topics\" section.");
    }

    // 5. Featured Articles Section Check
    const articlesBlock = getSectionContent("Featured Articles") || getSectionContent("Latest Posts") || getSectionContent("Pillar Content");
    if (articlesBlock) {
      const articleLinks = articlesBlock.match(/\[([^\]]+)\]\(([^)]*)\)/gi) || [];
      if (articleLinks.length > 0) {
        passed.push(`Featured Articles: Found section with ${articleLinks.length} post links.`);
      } else {
        warnings.push("Featured Articles: Section found, but contains no article links.");
      }
    } else {
      failed.push("Featured Articles: Missing \"## Featured Articles\" section.");
    }

    // 6. Authors & Contributors Check
    const authorsBlock = getSectionContent("Authors") || getSectionContent("Contributors") || getSectionContent("Editorial Board");
    if (authorsBlock) {
      const specificLinks = authorsBlock.match(/\[([^\]]+)\]\(([^)]*\/(author|profile|writer|editor)\/[^)]*)\)/gi) || [];
      const genericLinks = authorsBlock.match(/\[([^\]]+)\]\(([^)]*)\)/gi) || [];
      
      if (specificLinks.length > 0) {
        passed.push(`Authors: Found section with ${specificLinks.length} author profile links matching /author/ or /profile/ patterns.`);
      } else if (genericLinks.length > 0) {
        warnings.push("Authors: Found biography links, but they do not use standard profile paths (/author/).");
      } else {
        warnings.push("Authors: Section found, but contains no writer profile links.");
      }
    } else {
      failed.push("Authors: Missing \"## Authors\" or \"## Contributors\" section.");
    }

    // 7. Editorial Policies Check (Fact-Checking, Corrections, Ethics)
    const policiesBlock = getSectionContent("Policies") || getSectionContent("Editorial Policies");
    if (policiesBlock) {
      const links = policiesBlock.match(/\[([^\]]+)\]\(([^)]*)\)/gi) || [];
      const hasFactCheck = /(fact|check)/i.test(policiesBlock);
      const hasCorrections = /(correct|retract)/i.test(policiesBlock);
      const hasEthics = /(ethic|standards)/i.test(policiesBlock);
      let statusStr = `Policies: Found "## Policies" with ${links.length} policy links.`;
      
      if (hasFactCheck && hasCorrections && hasEthics) {
        passed.push(`${statusStr} References to Fact-Checking, Corrections, and Ethics standards are present.`);
      } else {
        warnings.push(`${statusStr} Missing references for: ${[hasFactCheck ? "" : "Fact-Checking", hasCorrections ? "" : "Corrections", hasEthics ? "" : "Ethics/Standards"].filter(Boolean).join(", ")}.`);
      }
    } else {
      failed.push("Policies: Missing \"## Policies\" or \"## Editorial Policies\" section.");
    }

    // 8. Contact & Tips Check
    const contactBlock = getSectionContent("Contact") || getSectionContent("Tips") || getSectionContent("Tip Line");
    if (contactBlock) {
      const hasEmail = /Email\s*:\s*\S+/i.test(contactBlock) || /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/i.test(contactBlock);
      const hasPhone = /Phone\s*:\s*\S+/i.test(contactBlock) || /\+?[0-9\s-]{7,20}/.test(contactBlock);
      
      if (hasEmail && hasPhone) {
        passed.push("Contact: Found \"## Contact\" with both Email and Phone details.");
      } else {
        warnings.push(`Contact: Section found, but missing details: ${[hasEmail ? "" : "Email", hasPhone ? "" : "Phone"].filter(Boolean).join(", ")}.`);
      }
    } else {
      failed.push("Contact: Missing \"## Contact\" section.");
    }

    // 9. Sitemap Check
    const sitemapMatch = content.match(/sitemap/i);
    const hasSitemapIndex = content.match(/sitemap(_index)?\.xml/i) || content.match(/feed/i);
    if (sitemapMatch) {
      if (hasSitemapIndex) {
        passed.push(`Sitemap: Found sitemap URL or RSS feed reference.`);
      } else {
        warnings.push(`Sitemap: Sitemap reference found, but does not match standard patterns (sitemap.xml or RSS feeds).`);
      }
    } else {
      failed.push("Sitemap: Missing \"## sitemap\" section or XML sitemap links.");
    }

    // --- Output Results to Developer Console ---
    console.log("\n--- INSPECTION RESULTS (News/Blog Spec Validation) ---");
    
    if (passed.length > 0) {
      console.log(`\n%c[✓] PASSED CHECKS (${passed.length}):`, "color: #2ed573; font-weight: bold;");
      passed.forEach(msg => console.log(" ✓ " + msg));
    }
    
    if (warnings.length > 0) {
      console.log(`\n%c[⚠] WARNINGS (${warnings.length}):`, "color: #ffa502; font-weight: bold;");
      warnings.forEach(msg => console.log(" ⚠ " + msg));
    }
    
    if (failed.length > 0) {
      console.log(`\n%c[✗] FAILED CHECKS (${failed.length}):`, "color: #ff4757; font-weight: bold;");
      failed.forEach(msg => console.log(" ✗ " + msg));
    }
    
    console.log("\n-------------------------------------------");
    console.log("RAW PREVIEW (First 200 characters):");
    console.log(content.length > 200 ? content.substring(0, 200) + "..." : content);

  } catch (err) {
    console.log("%c[✗] llms.txt NOT FOUND (Network Error or CORS issue): " + err.message, "color: #ff4757; font-weight: bold;");
  }
})();
