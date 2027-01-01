#!/usr/bin/env node
/**
 * AI Engineering Academy — Validation Script
 * Checks syntax, unique course/module/panel IDs, panel roots, quiz data,
 * and one-to-one registry coverage. No third-party dependencies.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');
const vm = require('vm');

const htmlPath = path.join(__dirname, '..', 'src', 'ai-academy.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const fail = message => { console.error('✗ ' + message); process.exit(1); };
const script = html.match(/<script>([\s\S]*?)<\/script>/)?.[1];
if (!script) fail('HTML script block missing');

console.log('\n── AI Engineering Academy Validator ──');
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'academy-validate-'));
let syntaxError;
try {
  const tempFile = path.join(tempDir, 'academy.js');
  fs.writeFileSync(tempFile, script);
  execFileSync(process.execPath, ['--check', tempFile], { stdio: 'pipe' });
} catch (error) {
  syntaxError = error.stderr?.toString() || error.message;
} finally {
  fs.rmSync(tempDir, { recursive: true, force: true });
}
if (syntaxError) fail('JavaScript syntax: ' + syntaxError);
console.log('✓ JavaScript syntax');

const courseSource = script.match(/const COURSES = (\[[\s\S]*?\]); \/\/ end COURSES/)?.[1];
const panelSource = script.match(/const PANEL_CONTENT = \{([\s\S]*?)\}; \/\/ end PANEL_CONTENT/)?.[1];
if (!courseSource || !panelSource) fail('COURSES or PANEL_CONTENT marker missing');
let courses;
try {
  courses = vm.runInNewContext(courseSource, {}, { timeout: 1000 });
} catch (error) {
  fail('Cannot parse course registry: ' + error.message);
}
if (!Array.isArray(courses)) fail('COURSES is not an array');

const errors = [];
const panelKeys = new Set();
const entries = [...panelSource.matchAll(/^\s*'([a-z][a-z0-9]*:[a-z][a-z0-9]*)'\s*:\s*\(\)/gm)];
for (const [i, entry] of entries.entries()) {
  const key = entry[1];
  if (panelKeys.has(key)) errors.push('Duplicate panel: ' + key);
  panelKeys.add(key);
  const body = panelSource.slice(entry.index, entries[i + 1]?.index);
  const actualId = body.match(/id="(panel-[a-z][a-z0-9]*-[a-z][a-z0-9]*)"/)?.[1];
  const expectedId = 'panel-' + key.replace(':', '-');
  if (actualId !== expectedId) errors.push(key + ': expected root ' + expectedId + ', got ' + actualId);
}

// Panels are template literals, which consume single backslashes: C:\models would show as C:models.
// Only \\ (a visible backslash), \` and \$ are allowed inside panel source.
const panelStartLine = html.slice(0, html.indexOf(panelSource)).split('\n').length;
for (const match of panelSource.matchAll(/\\([\s\S])/g)) {
  if ('\\`$'.includes(match[1])) continue;
  const line = panelStartLine + panelSource.slice(0, match.index).split('\n').length - 1;
  errors.push('Line ' + line + ': single backslash is lost on the page, write \\\\ instead: ' +
    JSON.stringify(panelSource.slice(Math.max(0, match.index - 20), match.index + 15)));
}

const courseIds = new Set();
const moduleKeys = new Set();
const available = courses.filter(course => course.status === 'available');
for (const course of courses) {
  if (courseIds.has(course.id)) errors.push('Duplicate course: ' + course.id);
  courseIds.add(course.id);
  if (course.status !== 'available') continue;
  const modules = course.sections.flatMap(section => section.modules);
  for (const module of modules) {
    const key = course.id + ':' + module.id;
    if (moduleKeys.has(key)) errors.push('Duplicate module: ' + key);
    moduleKeys.add(key);
    if (!panelKeys.has(key)) errors.push('Missing panel: ' + key);
  }
  if (modules.some(module => module.id === 'quiz')) {
    if (!Array.isArray(course.quiz) || course.quiz.length < 8) {
      errors.push(course.id + ': quiz requires at least 8 questions');
    } else {
      course.quiz.forEach((q, i) => {
        if (!q.q?.trim() || !Array.isArray(q.options) || q.options.length !== 4 ||
          q.options.some(o => typeof o !== 'string' || !o.trim()) ||
          !Number.isInteger(q.correct) || q.correct < 0 || q.correct >= q.options.length ||
          !q.explanation?.trim()) errors.push(course.id + ': invalid quiz question ' + (i + 1));
      });
    }
    const quizPanel = entries.find(entry => entry[1] === course.id + ':quiz');
    if (quizPanel) {
      const idx = entries.indexOf(quizPanel);
      const body = panelSource.slice(quizPanel.index, entries[idx + 1]?.index);
      for (const id of ['quiz-container-', 'quiz-next-', 'quiz-score-', 'quiz-complete-']) {
        if (!body.includes('id="' + id + course.id + '"')) errors.push(course.id + ': quiz DOM ID missing: ' + id + course.id);
      }
    }
  }
  console.log('  [' + course.id + '] ' + course.longTitle + ' (' + modules.length + ' modules)');
}
for (const key of panelKeys) {
  if (!moduleKeys.has(key)) errors.push('Orphan panel: ' + key);
}
console.log('\nCourses: ' + available.length + ' | Modules: ' + moduleKeys.size + ' | Panels: ' + panelKeys.size);
console.log('File size: ' + (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1) + ' KiB');
if (errors.length) fail(errors.join('\n✗ '));
console.log('✓ Registry, panel roots and quiz data matched. Academy is valid.');
