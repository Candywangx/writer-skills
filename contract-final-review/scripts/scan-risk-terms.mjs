#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import process from 'node:process';

const groups = [
  {
    name: 'hard-commitment',
    terms: ['建立', '建成', '完成', '制定', '推动实施', '实现落地'],
  },
  {
    name: 'overbroad-scope',
    terms: ['全行业', '全链条', '全过程', '逐企业', '逐产品'],
  },
  {
    name: 'external-dependency',
    terms: ['专家咨询', '企业调研', '会议组织', '第三方采信', '认证采信', '国际合作'],
  },
  {
    name: 'long-tail-obligation',
    terms: ['持续支撑', '长期跟踪', '后续政策服务', '持续服务'],
  },
  {
    name: 'acceptance-pressure',
    terms: ['验收依据', '验收内容', '资料清单', '会议纪要', '调研记录'],
  },
];

function usage() {
  console.error('Usage: node contract-final-review/scripts/scan-risk-terms.mjs <file.md|file.txt|file.docx> [...]');
}

function xmlToText(xml) {
  return xml
    .replace(/<w:tab\/>/gu, '\t')
    .replace(/<\/w:p>/gu, '\n')
    .replace(/<[^>]+>/gu, '')
    .replace(/&lt;/gu, '<')
    .replace(/&gt;/gu, '>')
    .replace(/&amp;/gu, '&');
}

function readDocx(file) {
  const result = spawnSync('unzip', ['-p', file, 'word/document.xml'], {
    encoding: 'utf8',
    maxBuffer: 1024 * 1024 * 50,
  });
  if (result.status !== 0) {
    throw new Error(`Could not read DOCX XML with unzip: ${result.stderr || result.error?.message || file}`);
  }
  return xmlToText(result.stdout);
}

function readDocument(file) {
  if (file.toLowerCase().endsWith('.docx')) {
    return readDocx(file);
  }
  return readFileSync(file, 'utf8');
}

function lineMatches(file, text) {
  const rows = [];
  const lines = text.split(/\r?\n/u);
  for (const [index, line] of lines.entries()) {
    for (const group of groups) {
      for (const term of group.terms) {
        if (line.includes(term)) {
          rows.push({
            file,
            line: index + 1,
            group: group.name,
            term,
            text: line.trim().slice(0, 160),
          });
        }
      }
    }
  }
  return rows;
}

const files = process.argv.slice(2);
if (files.length === 0) {
  usage();
  process.exit(2);
}

let exitCode = 0;
for (const file of files) {
  const fullPath = path.resolve(file);
  if (!existsSync(fullPath)) {
    console.error(`[missing] ${file}`);
    exitCode = 2;
    continue;
  }
  try {
    const text = readDocument(fullPath);
    const matches = lineMatches(file, text);
    if (matches.length === 0) {
      console.log(`[ok] ${file}: no configured risk terms found`);
      continue;
    }
    for (const match of matches) {
      console.log(`${match.file}:${match.line} [${match.group}] ${match.term} :: ${match.text}`);
    }
  } catch (error) {
    console.error(`[error] ${file}: ${error.message}`);
    exitCode = 2;
  }
}

process.exit(exitCode);
