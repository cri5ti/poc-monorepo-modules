# Monorepo Multi-Module TypeScript React POC

POC demonstrating monorepo architecture with Nx, TypeScript project references, and dynamic module loading.

## Structure

```
modules/
  utils/          - Shared utilities
  ux/             - UI primitives (Button, Page, Label)
  app-framework/  - Router hooks and module registry
  app-shell/      - Sidebar and page presenter
  feat-customer/  - Customer feature module
  feat-invoice/   - Invoice feature module
apps/
  main/           - Main application entry point
```

## Module Isolation

- Each module has its own `tsconfig.json` with `composite: true`
- TypeScript project references ensure type safety across modules
- Modules build independently via Nx

## Dynamic Loading

Features are registered and loaded dynamically:
- Module registry maps routes to loaders
- Lazy loading via dynamic `import()`
- Code splitting per feature module

## Run

```bash
npm run dev
```

## Build

```bash
npm run build
```

