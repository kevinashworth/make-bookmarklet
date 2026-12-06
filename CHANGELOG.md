# Changelog

## [2.1.1](https://github.com/kevinashworth/make-bookmarklet/compare/v2.1.0...v2.1.1) (2026-06-03)


### Bug Fixes

* **deps:** remediate npm audit vulnerabilities ([108e3c5](https://github.com/kevinashworth/make-bookmarklet/commit/108e3c5402082914f4e79dcf07e5b5931556f4b1))

# [2.1.0](https://github.com/kevinashworth/make-bookmarklet/compare/v2.0.3...v2.1.0) (2026-01-26)


### Features

* add @semantic-release/npm plugin and update changelog structure ([684ad82](https://github.com/kevinashworth/make-bookmarklet/commit/684ad828a576389407bcf2c3616e2020b20bac1d))

## [2.0.3](https://github.com/kevinashworth/make-bookmarklet/compare/v2.0.2...v2.0.3) (2026-01-26)

### Bug Fixes

- test semantic-release workflow ([cbf5f6a](https://github.com/kevinashworth/make-bookmarklet/commit/cbf5f6aecc0a59eb41ef8a76a0488665824c38fd))
- update CI workflow to use RELEASE_PAT for secure token management ([cd40884](https://github.com/kevinashworth/make-bookmarklet/commit/cd4088463076fe408fb9d22d93724940225a8784))
- verify semantic-release configuration ([8a2d042](https://github.com/kevinashworth/make-bookmarklet/commit/8a2d04218a86fd2804adefd140743f0c214508af))
- verify semantic-release configuration ([53e88c1](https://github.com/kevinashworth/make-bookmarklet/commit/53e88c14566ea295c54c19acf86a1c3594efee83))

## [2.0.2](https://github.com/kevinashworth/make-bookmarklet/compare/v2.0.1...v2.0.2) (2026-01-23)

### Bug Fixes

- proper YAML syntax ([afa34e5](https://github.com/kevinashworth/make-bookmarklet/commit/afa34e50e9c6e5759c7fcaf50ef42aa29fa8e65b))
- update permissions for CI jobs in workflow ([aa37ff6](https://github.com/kevinashworth/make-bookmarklet/commit/aa37ff6af82edd62650ff797fdf101688e737b54))

## 2.1.5

### Patch Changes

- 9d5ec48: chore(deps): bump katex, cross-spawn, re2js for dependabot alerts; cooldown ncu, as well

## 2.1.4

### Patch Changes

- c98c423: update packages
  
  At the end of the process, ncu shows "All dependencies not in cooldown match the latest package versions :)"

## 2.1.3

### Patch Changes

- c2dc6d7: New: Add a GitHub workflow to automate changeset version releases.

## 2.1.2

### Patch Changes

- 82f45cc: - **Add** changesets.
  - **Remove** semantic-release.

  This is my first changeset. Choosing `patch` as a cautious first step. I expect to use changesets manually for this changeset, and then figure out an automated workflow.

## 2.0.0 — 2026-01-20

### BREAKING CHANGES

- Migration to ESM: package is now ESM-only (package.json includes `"type": "module"`).
- Node.js 22 or newer is required (`engines.node` updated to `>=22`).
- Tests switched to Vitest and some internals (CLI and modules) now use `import`/`export`.

Other notable changes:

- Added `bin` entries for `make-bookmarklet` and `unmake-bookmarklet`.
- Updated README with Node >=20 requirement and `npx` guidance.

## 2.0.1 — 2026-01-22

### FIXES

- Tests: made tests more robust; fixed `unmake-bookmarklet` unit test to exercise decode errors instead of mocking `prettier.format`, avoiding fragile tests.
- Tests: minor mocking, cleanup, and reliability improvements.
- No functional or CLI behavior changes.
