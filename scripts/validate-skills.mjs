#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const scriptDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(scriptDir, '..');
const requested = process.argv.slice(2);
const namePattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;

function listSkillNames() {
  return readdirSync(repoRoot)
    .filter((entry) => {
      const fullPath = path.join(repoRoot, entry);
      return statSync(fullPath).isDirectory()
        && !entry.startsWith('.')
        && !['scripts', 'node_modules', 'test', 'docs'].includes(entry);
    })
    .sort();
}

function readFrontmatter(file) {
  const text = readFileSync(file, 'utf8');
  const match = text.match(/^---\n([\s\S]*?)\n---\n/u);
  if (!match) {
    throw new Error('missing YAML frontmatter');
  }
  const frontmatter = match[1];
  const fields = {};
  for (const line of frontmatter.split('\n')) {
    const field = line.match(/^([A-Za-z0-9_-]+):\s*(.*)$/u);
    if (field) {
      fields[field[1]] = field[2].replace(/^["']|["']$/gu, '').trim();
    }
  }
  return { fields, frontmatter, body: text.slice(match[0].length) };
}

function fail(errors, message) {
  errors.push(message);
}

function validateSkill(skillName) {
  const errors = [];
  const skillDir = path.join(repoRoot, skillName);
  const skillFile = path.join(skillDir, 'SKILL.md');
  const agentFile = path.join(skillDir, 'agents', 'openai.yaml');

  if (!namePattern.test(skillName)) {
    fail(errors, `${skillName}: directory name must be lowercase hyphen-case`);
  }
  if (!existsSync(skillFile)) {
    fail(errors, `${skillName}: missing SKILL.md`);
    return errors;
  }

  try {
    const { fields, frontmatter, body } = readFrontmatter(skillFile);
    const keys = [...frontmatter.matchAll(/^([A-Za-z0-9_-]+):/gmu)].map((match) => match[1]);
    const unexpected = keys.filter((key) => !['name', 'description'].includes(key));
    if (unexpected.length > 0) {
      fail(errors, `${skillName}: frontmatter must only contain name and description; found ${unexpected.join(', ')}`);
    }
    if (fields.name !== skillName) {
      fail(errors, `${skillName}: frontmatter name must match directory name`);
    }
    if (!fields.description || fields.description.length < 40) {
      fail(errors, `${skillName}: description should clearly explain purpose and triggers`);
    }
    if (body.trim().length < 200) {
      fail(errors, `${skillName}: SKILL.md body is too short to guide usage`);
    }
  } catch (error) {
    fail(errors, `${skillName}: ${error.message}`);
  }

  if (!existsSync(agentFile)) {
    fail(errors, `${skillName}: missing agents/openai.yaml`);
  } else {
    const agentYaml = readFileSync(agentFile, 'utf8');
    for (const required of ['display_name', 'short_description', 'default_prompt']) {
      if (!agentYaml.includes(`${required}:`)) {
        fail(errors, `${skillName}: agents/openai.yaml missing ${required}`);
      }
    }
  }

  return errors;
}

const skills = requested.length > 0 ? requested : listSkillNames();
let errors = [];
for (const skill of skills) {
  errors = errors.concat(validateSkill(skill));
}

if (errors.length > 0) {
  for (const error of errors) {
    console.error(`- ${error}`);
  }
  process.exit(1);
}

console.log(`Validated ${skills.length} skill(s): ${skills.join(', ')}`);
