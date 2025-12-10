# Development Guide

## Creating a New Feature Module

Simply run:

```bash
npm run new-feat <module-name>
```

Example:
```bash
npm run new-feat projects
```

This will:
- Generate the module structure using Nx
- Add `scope:feature` tag
- Update TypeScript configs and path aliases
- Register the module in the app
- Create a starter component
- Sync TypeScript project references

Then just edit the generated component and you're done!

### Module Boundary Rules

- `scope:feature` modules can only depend on:
  - `scope:shared` (utils, ux)
  - `scope:framework` (app-framework)
- Feature modules **cannot** depend on:
  - Other feature modules
  - `scope:shell` (app-shell)
  - `scope:app` (apps)
