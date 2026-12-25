#!/usr/bin/env node
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import readline from 'node:readline/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const serverPath = path.join(rootDir, 'dist', 'server.js');
const home = os.homedir();
const platform = process.platform;

const RULE_START = '<!-- topic-postits:start -->';
const RULE_END = '<!-- topic-postits:end -->';

function printHelp() {
  console.log(`
topic-postits multi-AI setup

Usage:
  npm run setup -- [options]

Targets (if omitted, detects installed AIs interactively):
  --antigravity       Install full Antigravity plugin (~/.gemini/config/plugins/topic-postits)
  --claude            Configure Claude Desktop MCP + global ~/.claude/CLAUDE.md rule
  --cursor            Configure Cursor MCP (~/.cursor/mcp.json) + global rule
  --vscode            Configure VS Code MCP (user mcp.json)
  --opencode          Configure OpenCode (~/.config/opencode/opencode.json) + global AGENTS.md
  --gemini-cli        Configure Gemini CLI (~/.gemini/settings.json) + ~/.gemini/GEMINI.md
  --all               Configure all detected AIs

Options:
  --key <IMV-...>     Your ThreadPin Beta Key from https://postits.imagoviva.dev
  --project <dir>     Also install project-level rules (.cursor/rules, CLAUDE.md, AGENTS.md) in <dir>
  --port <N>          Local web board port for non-MCP-App clients (default: 4173)
  --no-web            Disable --web-port on non-MCP-App clients (Markdown-only mode)
  --dry-run           Preview changes without modifying any files
  --help              Show this help
`);
}

function parseCli(argv) {
  const opts = {
    targets: new Set(),
    all: false,
    licenseKey: process.env.IMAGOVIVA_LICENSE_KEY || '',
    projectDir: null,
    webPort: 4173,
    noWeb: false,
    dryRun: false,
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--help' || a === '-h') opts.help = true;
    else if (a === '--antigravity') opts.targets.add('antigravity');
    else if (a === '--claude') opts.targets.add('claude');
    else if (a === '--cursor') opts.targets.add('cursor');
    else if (a === '--vscode') opts.targets.add('vscode');
    else if (a === '--opencode') opts.targets.add('opencode');
    else if (a === '--gemini-cli') opts.targets.add('gemini-cli');
    else if (a === '--all') opts.all = true;
    else if (a === '--no-web') opts.noWeb = true;
    else if (a === '--dry-run') opts.dryRun = true;
    else if (a.startsWith('--key=')) opts.licenseKey = a.slice('--key='.length).trim();
    else if (a === '--key' && argv[i + 1]) opts.licenseKey = argv[++i].trim();
    else if (a.startsWith('--port=')) opts.webPort = Number(a.slice('--port='.length)) || 4173;
    else if (a === '--port' && argv[i + 1]) opts.webPort = Number(argv[++i]) || 4173;
    else if (a.startsWith('--project=')) opts.projectDir = path.resolve(a.slice('--project='.length));
    else if (a === '--project' && argv[i + 1]) opts.projectDir = path.resolve(argv[++i]);
  }
  return opts;
}

function getClaudeConfigPath() {
  if (platform === 'darwin') {
    return path.join(home, 'Library', 'Application Support', 'Claude', 'claude_desktop_config.json');
  }
  if (platform === 'win32') {
    return path.join(process.env.APPDATA || path.join(home, 'AppData', 'Roaming'), 'Claude', 'claude_desktop_config.json');
  }
  return path.join(home, '.config', 'Claude', 'claude_desktop_config.json');
}

function getVSCodeMcpPath() {
  if (platform === 'darwin') {
    return path.join(home, 'Library', 'Application Support', 'Code', 'User', 'mcp.json');
  }
  if (platform === 'win32') {
    return path.join(process.env.APPDATA || path.join(home, 'AppData', 'Roaming'), 'Code', 'User', 'mcp.json');
  }
  return path.join(home, '.config', 'Code', 'User', 'mcp.json');
}

function detectInstalledAIs() {
  const detected = [];
  if (fs.existsSync(path.join(home, '.gemini'))) {
    detected.push('antigravity');
    detected.push('gemini-cli');
  }
  if (fs.existsSync(path.dirname(getClaudeConfigPath())) || fs.existsSync(path.join(home, '.claude'))) {
    detected.push('claude');
  }
  if (fs.existsSync(path.join(home, '.cursor'))) {
    detected.push('cursor');
  }
  if (fs.existsSync(path.dirname(getVSCodeMcpPath()))) {
    detected.push('vscode');
  }
  if (fs.existsSync(path.join(home, '.config', 'opencode'))) {
    detected.push('opencode');
  }
  return detected;
}

function mergeJsonConfig(filePath, rootKey, serverKey, serverValue, dryRun) {
  let existing = {};
  const existed = fs.existsSync(filePath);
  if (existed) {
    try {
      existing = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    } catch {
      console.warn(`  ! Skipping ${filePath}: existing file is not valid JSON.`);
      return;
    }
  }

  const next = {
    ...existing,
    [rootKey]: {
      ...(existing[rootKey] && typeof existing[rootKey] === 'object' ? existing[rootKey] : {}),
      [serverKey]: serverValue,
    },
  };

  if (dryRun) {
    console.log(`  [dry-run] Would ${existed ? 'update (with .bak backup)' : 'create'}: ${filePath}`);
    return;
  }

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  if (existed) {
    fs.copyFileSync(filePath, `${filePath}.bak`);
  }
  fs.writeFileSync(filePath, `${JSON.stringify(next, null, 2)}\n`, 'utf8');
  console.log(`  ✓ ${existed ? 'Updated' : 'Created'} ${filePath}${existed ? ' (backup saved as .bak)' : ''}`);
}

function upsertMarkedMarkdown(filePath, content, dryRun) {
  const block = `${RULE_START}\n${content.trim()}\n${RULE_END}\n`;
  const existed = fs.existsSync(filePath);
  let next = block;

  if (existed) {
    const current = fs.readFileSync(filePath, 'utf8');
    const startIdx = current.indexOf(RULE_START);
    const endIdx = current.indexOf(RULE_END);
    if (startIdx !== -1 && endIdx !== -1 && endIdx > startIdx) {
      next = `${current.slice(0, startIdx)}${block}${current.slice(endIdx + RULE_END.length).replace(/^\n/, '')}`;
    } else {
      next = `${current.trimEnd()}\n\n${block}`;
    }
  }

  if (dryRun) {
    console.log(`  [dry-run] Would ${existed ? 'update' : 'create'} rule: ${filePath}`);
    return;
  }

  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, next, 'utf8');
  console.log(`  ✓ ${existed ? 'Updated' : 'Created'} rule ${filePath}`);
}

function buildServerEntry(opts, enableWebDefault, includeType = false) {
  const args = [serverPath];
  if (enableWebDefault && !opts.noWeb) {
    args.push(`--web-port=${opts.webPort}`);
  }
  const entry = includeType
    ? { type: 'stdio', command: 'node', args }
    : { command: 'node', args };
  if (opts.licenseKey) {
    entry.env = { IMAGOVIVA_LICENSE_KEY: opts.licenseKey };
  }
  return entry;
}

function installAntigravity(dryRun, licenseKey) {
  const targetDir = path.join(home, '.gemini', 'config', 'plugins', 'topic-postits');
  if (dryRun) {
    console.log(`  [dry-run] Would install Antigravity plugin to ${targetDir}${licenseKey ? ' (with Beta Key)' : ''}`);
    return;
  }
  fs.rmSync(targetDir, { recursive: true, force: true });
  fs.mkdirSync(path.join(targetDir, 'dist'), { recursive: true });
  fs.cpSync(path.join(rootDir, 'integrations', 'antigravity'), targetDir, { recursive: true });
  if (licenseKey) {
    const mcpPath = path.join(targetDir, 'mcp_config.json');
    const cfg = JSON.parse(fs.readFileSync(mcpPath, 'utf8'));
    cfg.mcpServers.board.env = { ...(cfg.mcpServers.board.env || {}), IMAGOVIVA_LICENSE_KEY: licenseKey };
    fs.writeFileSync(mcpPath, `${JSON.stringify(cfg, null, 2)}\n`, 'utf8');
  }
  fs.copyFileSync(path.join(rootDir, 'dist', 'server.js'), path.join(targetDir, 'dist', 'server.js'));
  fs.copyFileSync(path.join(rootDir, 'dist', 'board.html'), path.join(targetDir, 'dist', 'board.html'));
  fs.chmodSync(path.join(targetDir, 'dist', 'server.js'), 0o755);
  console.log(`  ✓ Installed Antigravity plugin at ${targetDir}`);
}

async function main() {
  const opts = parseCli(process.argv.slice(2));
  if (opts.help) {
    printHelp();
    return;
  }

  if (!fs.existsSync(serverPath)) {
    if (opts.dryRun) {
      console.log('[dry-run] Note: dist/server.js will be built when running without --dry-run.');
    } else {
      console.log('Building topic-postits...');
      execFileSync(process.execPath, [path.join(rootDir, 'scripts', 'build.mjs')], {
        cwd: rootDir,
        stdio: 'inherit',
      });
    }
  }

  const detected = detectInstalledAIs();
  let selected = Array.from(opts.targets);

  if (opts.all) {
    selected = detected.length > 0 ? detected : ['antigravity', 'claude', 'cursor', 'vscode', 'gemini-cli'];
  } else if (selected.length === 0) {
    if (!process.stdin.isTTY) {
      printHelp();
      return;
    }
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const allTargets = ['antigravity', 'claude', 'cursor', 'vscode', 'opencode', 'gemini-cli'];
    console.log('\nDetected AIs:', detected.length ? detected.join(', ') : 'none');
    console.log('Available targets:', allTargets.join(', '));
    const answer = await rl.question(
      `Which AIs do you want to configure? (comma-separated, or Enter for detected [${detected.join(',') || 'antigravity'}]): `,
    );
    if (!opts.licenseKey) {
      const keyAnswer = await rl.question(
        'Enter your ThreadPin Beta Key from https://postits.imagoviva.dev (or Enter to skip): ',
      );
      if (keyAnswer.trim()) opts.licenseKey = keyAnswer.trim();
    }
    rl.close();
    const raw = answer.trim() || (detected.length ? detected.join(',') : 'antigravity');
    selected = raw
      .split(',')
      .map((s) => s.trim().toLowerCase())
      .filter((s) => allTargets.includes(s));
  }

  const genericRule = fs.readFileSync(path.join(rootDir, 'integrations', 'generic', 'AGENTS.md'), 'utf8');
  const claudeRule = fs.readFileSync(path.join(rootDir, 'integrations', 'claude', 'CLAUDE.md'), 'utf8');
  const cursorRule = fs.readFileSync(path.join(rootDir, 'integrations', 'cursor', 'topic-postits.mdc'), 'utf8');

  console.log(`\nConfiguring topic-postits for: ${selected.join(', ')}${opts.dryRun ? ' (DRY RUN)' : ''}`);

  for (const target of selected) {
    console.log(`\n→ ${target}`);
    if (target === 'antigravity') {
      installAntigravity(opts.dryRun, opts.licenseKey);
    } else if (target === 'claude') {
      mergeJsonConfig(
        getClaudeConfigPath(),
        'mcpServers',
        'topic-postits',
        buildServerEntry(opts, true),
        opts.dryRun,
      );
      upsertMarkedMarkdown(path.join(home, '.claude', 'CLAUDE.md'), claudeRule, opts.dryRun);
    } else if (target === 'cursor') {
      mergeJsonConfig(
        path.join(home, '.cursor', 'mcp.json'),
        'mcpServers',
        'topic-postits',
        buildServerEntry(opts, true),
        opts.dryRun,
      );
      const cursorGlobalRule = path.join(home, '.cursor', 'rules', 'topic-postits.mdc');
      if (opts.dryRun) {
        console.log(`  [dry-run] Would write Cursor rule: ${cursorGlobalRule}`);
      } else {
        fs.mkdirSync(path.dirname(cursorGlobalRule), { recursive: true });
        fs.writeFileSync(cursorGlobalRule, cursorRule, 'utf8');
        console.log(`  ✓ Installed Cursor rule ${cursorGlobalRule}`);
      }
    } else if (target === 'vscode') {
      mergeJsonConfig(
        getVSCodeMcpPath(),
        'servers',
        'topic-postits',
        buildServerEntry(opts, true, true),
        opts.dryRun,
      );
    } else if (target === 'opencode') {
      const cmd = ['node', serverPath];
      if (!opts.noWeb) cmd.push(`--web-port=${opts.webPort}`);
      const ocEntry = {
        type: 'local',
        command: cmd,
        enabled: true,
        ...(opts.licenseKey ? { environment: { IMAGOVIVA_LICENSE_KEY: opts.licenseKey } } : {}),
      };
      mergeJsonConfig(
        path.join(home, '.config', 'opencode', 'opencode.json'),
        'mcp',
        'topic-postits',
        ocEntry,
        opts.dryRun,
      );
      upsertMarkedMarkdown(path.join(home, '.config', 'opencode', 'AGENTS.md'), genericRule, opts.dryRun);
    } else if (target === 'gemini-cli') {
      mergeJsonConfig(
        path.join(home, '.gemini', 'settings.json'),
        'mcpServers',
        'topic-postits',
        buildServerEntry(opts, true),
        opts.dryRun,
      );
      upsertMarkedMarkdown(path.join(home, '.gemini', 'GEMINI.md'), genericRule, opts.dryRun);
    }
  }

  if (opts.projectDir) {
    console.log(`\n→ Project-level rules in ${opts.projectDir}`);
    upsertMarkedMarkdown(path.join(opts.projectDir, 'AGENTS.md'), genericRule, opts.dryRun);
    upsertMarkedMarkdown(path.join(opts.projectDir, 'CLAUDE.md'), claudeRule, opts.dryRun);
    const projCursorRule = path.join(opts.projectDir, '.cursor', 'rules', 'topic-postits.mdc');
    if (opts.dryRun) {
      console.log(`  [dry-run] Would write ${projCursorRule}`);
    } else {
      fs.mkdirSync(path.dirname(projCursorRule), { recursive: true });
      fs.writeFileSync(projCursorRule, cursorRule, 'utf8');
      console.log(`  ✓ Installed ${projCursorRule}`);
    }
  }

  if (!opts.noWeb && selected.some((t) => t !== 'antigravity')) {
    console.log(`\nWeb board URL (for non-MCP-App clients): http://127.0.0.1:${opts.webPort}`);
  }
  console.log('\nSetup complete!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
