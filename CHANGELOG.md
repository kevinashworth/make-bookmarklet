# Changelog

All notable changes to this project are documented here, newest release first.

Releases 2.1.2 and later are versioned with [Changesets](https://github.com/changesets/changesets) and documented by [changelog-github](https://github.com/changesets/changesets/tree/main/packages/changelog-github), which links each entry to its pull request and commit. Entries before 2.1.2 were originally written by semantic-release or by hand; they have been restyled for consistency, with the wording preserved. Release dates live in the [git tags](https://github.com/kevinashworth/make-bookmarklet/tags).

## 2.1.5

### Patch Changes

- [#47](https://github.com/kevinashworth/make-bookmarklet/pull/47) [`9d5ec48`](https://github.com/kevinashworth/make-bookmarklet/commit/9d5ec482c853b534d86324840ca4ff1ac781be90) - chore(deps): bump katex, cross-spawn, re2js for dependabot alerts; cooldown ncu, as well

## 2.1.4

### Patch Changes

- [#43](https://github.com/kevinashworth/make-bookmarklet/pull/43) [`c98c423`](https://github.com/kevinashworth/make-bookmarklet/commit/c98c423a530c09167c836d1e093119eddc984291) - update packages

  At the end of the process, ncu shows "All dependencies not in cooldown match the latest package versions :)"

## 2.1.3

### Patch Changes

- [#41](https://github.com/kevinashworth/make-bookmarklet/pull/41) [`c2dc6d7`](https://github.com/kevinashworth/make-bookmarklet/commit/c2dc6d75fbe8f9d42864324a6de64759b3ddb180) - New: Add a GitHub workflow to automate changeset version releases.

## 2.1.2

### Patch Changes

- [#40](https://github.com/kevinashworth/make-bookmarklet/pull/40) [`82f45cc`](https://github.com/kevinashworth/make-bookmarklet/commit/82f45cccf0c3249bda76ebe211dc9afd19cfff05) - **Add** changesets; **Remove** semantic-release.

  This is my first changeset. Choosing `patch` as a cautious first step. I expect to use changesets manually for this changeset, and then figure out an automated workflow.

## 2.1.1

### Patch Changes

- [`108e3c5`](https://github.com/kevinashworth/make-bookmarklet/commit/108e3c5402082914f4e79dcf07e5b5931556f4b1) - **deps:** remediate npm audit vulnerabilities

## 2.1.0

### Minor Changes

- [`684ad82`](https://github.com/kevinashworth/make-bookmarklet/commit/684ad828a576389407bcf2c3616e2020b20bac1d) - add @semantic-release/npm plugin and update changelog structure

## 2.0.3

### Patch Changes

- [`cbf5f6a`](https://github.com/kevinashworth/make-bookmarklet/commit/cbf5f6aecc0a59eb41ef8a76a0488665824c38fd) - test semantic-release workflow
- [`cd40884`](https://github.com/kevinashworth/make-bookmarklet/commit/cd4088463076fe408fb9d22d93724940225a8784) - update CI workflow to use RELEASE_PAT for secure token management
- [`8a2d042`](https://github.com/kevinashworth/make-bookmarklet/commit/8a2d04218a86fd2804adefd140743f0c214508af) - verify semantic-release configuration
- [`53e88c1`](https://github.com/kevinashworth/make-bookmarklet/commit/53e88c14566ea295c54c19acf86a1c3594efee83) - verify semantic-release configuration

## 2.0.2

### Patch Changes

- [`afa34e5`](https://github.com/kevinashworth/make-bookmarklet/commit/afa34e50e9c6e5759c7fcaf50ef42aa29fa8e65b) - proper YAML syntax
- [`aa37ff6`](https://github.com/kevinashworth/make-bookmarklet/commit/aa37ff6af82edd62650ff797fdf101688e737b54) - update permissions for CI jobs in workflow

## 2.0.1

### Patch Changes

- Tests: made tests more robust; fixed `unmake-bookmarklet` unit test to exercise decode errors instead of mocking `prettier.format`, avoiding fragile tests.
- Tests: minor mocking, cleanup, and reliability improvements.
- No functional or CLI behavior changes.

## 2.0.0

### Major Changes

- Migration to ESM: package is now ESM-only (package.json includes `"type": "module"`).
- Node.js 22 or newer is required (`engines.node` updated to `>=22`).
- Tests switched to Vitest and some internals (CLI and modules) now use `import`/`export`.

Other notable changes:

- Added `bin` entries for `make-bookmarklet` and `unmake-bookmarklet`.
- Updated README with Node >=20 requirement and `npx` guidance.

## Before 2.0

Releases 1.0.0 through 1.6.0 (2020-07-30 to 2026-01-19) predate this changelog. See the [git tags](https://github.com/kevinashworth/make-bookmarklet/tags) for the full list.
