# Changelog

## [10.4.0](https://github.com/saltyshiomix/nextron/compare/v10.3.0..v10.4.0) - 2026-11-28

### Bug Fixes

- fix(build): stop packaging when the main process fails to compile ([#550](https://github.com/saltyshiomix/nextron/pull/550))

### Docs

- docs: fix dead electron-builder docs links ([#551](https://github.com/saltyshiomix/nextron/pull/551))

## [10.3.0](https://github.com/saltyshiomix/nextron/compare/v10.2.1..v10.3.0) - 2026-08-21

### Bug Fixes

- fix: Add missing tsconfig.json for ts-loader when using basic-lang-javascript example ( 51d3996c )

## [10.2.1](https://github.com/saltyshiomix/nextron/compare/v10.2.0..v10.2.1) - 2026-08-21

### What's New

- docs: Remove deprecated sections (README)

## [10.2.0](https://github.com/saltyshiomix/nextron/compare/v10.1.0..v10.2.0) - 2026-08-10

### What's New

- Bump `nextron` from v10.0.0 to 10.2.0

## [10.1.0](https://github.com/saltyshiomix/nextron/compare/v10.0.0..v10.1.0) - 2026-08-10

### What's New

- TypeScript v7 support
- Use ts-loader instead of babel-loader

### Bug Fixes

- https://github.com/saltyshiomix/nextron/issues/534

## [10.0.0](https://github.com/saltyshiomix/nextron/compare/v9.6.0..v10.0.0) - 2023-03-29

### Breaking Changes (Migration Guide)

- Upgrade `nextron` from v9 to v10
- Rename `main/background.ts` to `main/main.ts`
- Rename `package.json#main` field to `app/main.js`

### What's New

- Next.js v16 support
- ESM support
  - `package.json`
    - Set `package.json#type` to `module`
  - `next.config.js`
    - Use `export default` instead of `module.exports`
  - Codebase
    - Replace `__dirname` to `import.meta.dirname`

### Others

- Performance improvements
- Rewrite whole examples
