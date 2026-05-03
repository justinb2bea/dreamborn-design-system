#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const root = process.argv[2] ? path.resolve(process.argv[2]) : process.cwd();
const issues = [];
const counts = {
  files: 0,
  html: 0,
  css: 0,
  registers: 0,
  dreambornLinks: 0,
  proofClasses: 0,
  bebasMentions: 0
};

const textExtensions = new Set([".html", ".njk", ".md", ".css", ".jsx", ".tsx", ".js", ".ts"]);
const ignoredDirs = new Set([".git", "node_modules", "_site", "dist", "build", ".next", "checks", "prompts", "recipes", "examples"]);
const forbidden = [
  { name: "purple AI gradient", pattern: /linear-gradient\([^)]*(?:purple|violet|#7c3aed|#8b5cf6|#a855f7)/i },
  { name: "blue SaaS gradient", pattern: /linear-gradient\([^)]*(?:#2563eb|#3b82f6|#0ea5e9|blue)/i },
  { name: "generic AI claim", pattern: /transform your business with ai|ai-powered growth|unlock the power of ai/i },
  { name: "legacy tokens.css reference", pattern: /tokens\.css/i }
];
const proofPattern = /\bdb-(?:receipt|live-panel|proof-grid|agent-card|work-card|feed|ledger-row|article-proof)\b/;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ignoredDirs.has(entry.name)) continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      walk(fullPath);
      continue;
    }
    const ext = path.extname(entry.name);
    if (!textExtensions.has(ext)) continue;
    inspectFile(fullPath, ext);
  }
}

function report(file, message) {
  issues.push(`${path.relative(root, file)}: ${message}`);
}

function inspectFile(file, ext) {
  const basename = path.basename(file);
  if (basename === "design.md" || basename === "dreamborn.design.json") return;

  counts.files += 1;
  if ([".html", ".njk"].includes(ext)) counts.html += 1;
  if (ext === ".css") counts.css += 1;

  const text = fs.readFileSync(file, "utf8");
  if (/dreamborn\.css/.test(text)) counts.dreambornLinks += 1;
  const registerPattern = /data-register=(?:"(?:brand|editorial|forge|\{\{[^"]+\}\})"|'(?:brand|editorial|forge|\{\{[^']+\}\})')/;
  if (registerPattern.test(text)) counts.registers += 1;
  if (proofPattern.test(text)) counts.proofClasses += 1;
  if (/Bebas Neue|font-brand-heading|db-font-brand-signal/.test(text)) counts.bebasMentions += 1;

  for (const rule of forbidden) {
    if (rule.pattern.test(text)) report(file, `forbidden pattern: ${rule.name}`);
  }

  if ([".html", ".njk"].includes(ext)) {
    const hasBrandOrForge = /data-register=["'](?:brand|forge)["']/.test(text);
    const hasDreamborn = /dreamborn\.css/.test(text);
    const hasRegister = registerPattern.test(text);

    if (hasDreamborn && !hasRegister) report(file, "dreamborn.css is loaded but no data-register is declared");
    if (hasBrandOrForge && !proofPattern.test(text)) {
      report(file, "brand/forge surface has no Dreamborn proof component class");
    }
  }

  if (ext === ".css") {
    const brandHeadingUses = (text.match(/font-brand-heading/g) || []).length;
    const signalUses = (text.match(/font-brand-signal|db-font-brand-signal|db-signal/g) || []).length;
    if (brandHeadingUses > 4 && signalUses === 0) {
      report(file, "brand heading token appears heavily without explicit brand-signal role");
    }
  }
}

if (!fs.existsSync(root)) {
  console.error(`Path not found: ${root}`);
  process.exit(2);
}

walk(root);

console.log("Dreamborn design audit");
console.log(`Root: ${root}`);
console.log(`Files scanned: ${counts.files} (${counts.html} HTML/templates, ${counts.css} CSS)`);
console.log(`dreamborn.css references: ${counts.dreambornLinks}`);
console.log(`register declarations: ${counts.registers}`);
console.log(`proof component files: ${counts.proofClasses}`);
console.log(`Bebas/signal-related files: ${counts.bebasMentions}`);

if (issues.length) {
  console.log("\nFindings:");
  for (const issue of issues) console.log(`- ${issue}`);
  process.exitCode = 1;
} else {
  console.log("\nNo audit findings.");
}
