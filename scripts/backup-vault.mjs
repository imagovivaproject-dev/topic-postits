#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const home = os.homedir();
const doPush = process.argv.includes('--push');
const vaultDir = path.join(home, 'Documents', 'ThreadPin-Vault');

function findSourceDir() {
  const candidates = [
    process.env.TOPIC_POSTITS_DATA_DIR,
    path.join(home, '.gemini', 'antigravity', 'plugin_data', 'topic-postits'),
    path.join(home, '.topic-postits'),
  ].filter(Boolean);

  for (const dir of candidates) {
    if (fs.existsSync(path.join(dir, 'postits.json')) || fs.existsSync(path.join(dir, 'snapshots.json'))) {
      return dir;
    }
  }
  return candidates[0];
}

function readJsonSafe(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function buildProjectsIndex(postits, snapshots) {
  const map = new Map();
  const ensure = (rawTag) => {
    const name = (rawTag || '').trim() || 'Generale';
    const key = name.toLowerCase();
    if (!map.has(key)) map.set(key, { name, snapshots: [], postits: [] });
    return map.get(key);
  };

  for (const s of snapshots) ensure(s.topicTag).snapshots.push(s);
  for (const p of postits) ensure(p.topicTag).postits.push(p);

  const lines = [
    '# 📌 ThreadPin Vault — Indice Completo dei Progetti',
    '',
    `> Aggiornato il: ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC`,
    `> Progetti tracciati: **${map.size}** · Conversazioni salvate: **${snapshots.length}** · Post-it: **${postits.length}**`,
    '',
  ];

  const projectsRoot = path.join(vaultDir, 'progetti');
  fs.mkdirSync(projectsRoot, { recursive: true });

  for (const proj of map.values()) {
    lines.push(`---`, '', `## 📁 ${proj.name}`, '');
    const overview =
      proj.snapshots.find((s) => s.appOverview?.trim())?.appOverview?.trim() ||
      proj.postits.find((p) => p.category === 'main' && p.summary)?.summary ||
      '';
    if (overview) {
      lines.push(`> **🧩 Cosa fa l'app**: ${overview}`, '');
    }

    if (proj.snapshots.length > 0) {
      lines.push('### 💾 Conversazioni salvate', '');
      for (const s of proj.snapshots) {
        lines.push(`- **${s.name}** (\`${s.id}\`)`);
        if (s.summary) lines.push(`  - *Riassunto*: ${s.summary}`);
        if (s.decisions?.length) {
          lines.push(`  - *Decisioni*: ${s.decisions.join(' | ')}`);
        }
        if (s.nextSteps?.length) {
          lines.push(`  - *Prossimi passi*:`);
          for (const step of s.nextSteps) lines.push(`    - [ ] ${step}`);
        }
      }
      lines.push('');
    }

    if (proj.postits.length > 0) {
      lines.push('### 📌 Post-it', '');
      for (const p of proj.postits) {
        const icon = p.status === 'done' ? '✅' : p.status === 'parked' ? '⏸️' : '🟢';
        lines.push(`- ${icon} **${p.title}** (${p.category}/${p.status})`);
        if (p.summary) lines.push(`  - ${p.summary}`);
      }
      lines.push('');
    }

    // Write per-project subfolder inside progetti/<project-name>/
    const safeDirName =
      proj.name
        .replace(/[<>:"/\\|?*]+/g, '-')
        .replace(/\s+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '') || 'Generale';
    const projDir = path.join(projectsRoot, safeDirName);
    fs.mkdirSync(projDir, { recursive: true });
    fs.writeFileSync(
      path.join(projDir, 'postits.json'),
      `${JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), postits: proj.postits }, null, 2)}\n`,
      'utf8',
    );
    fs.writeFileSync(
      path.join(projDir, 'snapshots.json'),
      `${JSON.stringify({ version: 1, updatedAt: new Date().toISOString(), snapshots: proj.snapshots }, null, 2)}\n`,
      'utf8',
    );
    const projReadme = [`# 📁 ${proj.name}`, ''];
    if (overview) projReadme.push(`> **🧩 Cosa fa l'app**: ${overview}`, '');
    if (proj.snapshots.length > 0) {
      projReadme.push('## 💾 Conversazioni salvate', '');
      for (const s of proj.snapshots) {
        projReadme.push(`### ${s.name} (\`${s.id}\`)`, '', s.summary || '', '');
        if (s.decisions?.length) projReadme.push('**Decisioni:**', ...s.decisions.map((d) => `- ${d}`), '');
        if (s.nextSteps?.length) projReadme.push('**Prossimi passi:**', ...s.nextSteps.map((n) => `- [ ] ${n}`), '');
      }
    }
    if (proj.postits.length > 0) {
      projReadme.push('## 📌 Post-it', '');
      for (const p of proj.postits) {
        projReadme.push(`- **${p.title}** (${p.category}/${p.status}): ${p.summary || ''}`);
      }
      projReadme.push('');
    }
    fs.writeFileSync(path.join(projDir, 'README.md'), `${projReadme.join('\n')}\n`, 'utf8');
  }

  return `${lines.join('\n')}\n`;
}

const srcDir = findSourceDir();
fs.mkdirSync(vaultDir, { recursive: true });

const postitsData = readJsonSafe(path.join(srcDir, 'postits.json'), { version: 1, postits: [] });
const snapshotsData = readJsonSafe(path.join(srcDir, 'snapshots.json'), { version: 1, snapshots: [] });

const postits = Array.isArray(postitsData.postits) ? postitsData.postits : [];
const snapshots = Array.isArray(snapshotsData.snapshots) ? snapshotsData.snapshots : [];

fs.writeFileSync(path.join(vaultDir, 'postits.json'), `${JSON.stringify(postitsData, null, 2)}\n`, 'utf8');
fs.writeFileSync(path.join(vaultDir, 'snapshots.json'), `${JSON.stringify(snapshotsData, null, 2)}\n`, 'utf8');
fs.writeFileSync(path.join(vaultDir, 'PROGETTI.md'), buildProjectsIndex(postits, snapshots), 'utf8');

console.log(`✓ Vault aggiornato in ${vaultDir}`);
console.log(`  - ${postits.length} Post-it`);
console.log(`  - ${snapshots.length} Conversazioni salvate`);
console.log(`  - Indice leggibile: ${path.join(vaultDir, 'PROGETTI.md')}`);

if (doPush) {
  console.log('\nSincronizzazione su GitHub privato (threadpin-vault)...');
  execFileSync('ptg', ['push', '-d', vaultDir, '-p', '-n', 'threadpin-vault', '-m', 'Backup ThreadPin Vault', '-y'], {
    stdio: 'inherit',
  });
}
