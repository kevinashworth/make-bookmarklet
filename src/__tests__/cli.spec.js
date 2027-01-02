import { execa } from 'execa';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { test, expect } from 'vitest';

const fixturePath = path.join('src', '__tests__', '__fixtures__', 'input', 'whitespace.js');

test('make-bookmarklet --help prints usage', async () => {
  const { stdout } = await execa('node', ['src/make-bookmarklet.js', '--help']);
  expect(stdout).toContain('Usage: make-bookmarklet');
});

test('unmake-bookmarklet --help prints usage', async () => {
  const { stdout } = await execa('node', ['src/unmake-bookmarklet.js', '--help']);
  expect(stdout).toContain('Usage: unmake-bookmarklet');
});

test('make-bookmarklet reads from stdin when piped', async () => {
  const input = fs.readFileSync(fixturePath, 'utf8');
  const { stdout } = await execa('node', ['src/make-bookmarklet.js'], { input });
  // When piped, stdout should be just the bookmarklet
  expect(stdout.trim().startsWith('javascript:')).toBe(true);
});

test('make-bookmarklet outputs bookmarklet to stdout', async () => {
  const { stdout } = await execa('node', ['src/make-bookmarklet.js', fixturePath]);
  expect(stdout.trim().includes('javascript:')).toBe(true);
});

test('unmake-bookmarklet reads from stdin when piped', async () => {
  const bm = fs.readFileSync(path.join('src', '__tests__', '__fixtures__', 'input', 'whitespace.js'), 'utf8');
  const { stdout } = await execa('node', ['src/unmake-bookmarklet.js'], { input: `javascript:${encodeURIComponent(bm)}` });
  expect(stdout.trim().length).toBeGreaterThan(0);
});

test('unmake-bookmarklet runs with relative path and file argument', async () => {
  const { stdout } = await execa('node', ['src/unmake-bookmarklet.js', 'examples/bookmarklets/b1.js']);
  // When run non-interactively (captured stdout), CLI prints the formatted code; assert content is present
  expect(stdout).toContain('earningsList_rppDD');
});

test('unmake-bookmarklet runs with ./src path', async () => {
  const { stdout } = await execa('node', ['./src/unmake-bookmarklet.js', 'examples/bookmarklets/b1.js']);
  expect(stdout).toContain('earningsList_rppDD');
});

test('unmake-bookmarklet runs with absolute script path', async () => {
  const script = path.resolve('src/unmake-bookmarklet.js');
  const { stdout } = await execa('node', [script, 'examples/bookmarklets/b1.js']);
  expect(stdout).toContain('earningsList_rppDD');
});

test('make-bookmarklet produces output when run through a symlink', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'make-bookmarklet-bin-'));
  const symlinkPath = path.join(tmpDir, 'make-bookmarklet.js');
  try {
    fs.symlinkSync(path.resolve('src/make-bookmarklet.js'), symlinkPath);
    const { stdout } = await execa('node', [symlinkPath, fixturePath, '--no-clipboard']);
    expect(stdout.trim().startsWith('javascript:')).toBe(true);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('unmake-bookmarklet produces output when run through a symlink', async () => {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'unmake-bookmarklet-bin-'));
  const symlinkPath = path.join(tmpDir, 'unmake-bookmarklet.js');
  try {
    fs.symlinkSync(path.resolve('src/unmake-bookmarklet.js'), symlinkPath);
    const { stdout } = await execa('node', [symlinkPath, 'examples/bookmarklets/b1.js', '--no-clipboard']);
    expect(stdout).toContain('earningsList_rppDD');
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});
