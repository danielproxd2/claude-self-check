#!/usr/bin/env node
// Copies SKILL.md into Claude Code's skills folder. It changes nothing else and uses no network.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const dir = path.join(process.env.CLAUDE_CONFIG_DIR || path.join(os.homedir(), '.claude'), 'skills', 'claude-self-check');
const target = path.join(dir, 'SKILL.md');
const skill = fs.readFileSync(path.join(__dirname, 'SKILL.md'));

if (fs.existsSync(path.join(dir, '.git'))) {
  console.error(`Already installed with git. To update it, run:\n  git -C "${dir}" pull`);
  process.exit(1);
}
fs.mkdirSync(dir, { recursive: true });
if (fs.existsSync(target) && !fs.readFileSync(target).equals(skill)) {
  fs.copyFileSync(target, `${target}.old`);
  console.log(`Kept your previous version as ${target}.old`);
}
fs.writeFileSync(target, skill);
console.log(`Installed in ${dir}\nOpen a new Claude Code session in a repo and type /claude-self-check`);
