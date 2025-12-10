#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const moduleName = process.argv[2];

if (!moduleName) {
  console.error('Usage: npm run new-feat <module-name>');
  console.error('Example: npm run new-feat projects');
  process.exit(1);
}

const featName = moduleName.startsWith('feat-') ? moduleName : `feat-${moduleName}`;
const moduleDir = `modules/${featName}`;
const modulePath = `./${moduleDir}`;
const viewName = `${capitalize(moduleName.replace('feat-', ''))}View`;
const routeName = `/${moduleName.replace('feat-', '')}`;
const displayName = capitalize(moduleName.replace('feat-', ''));

console.log(`Creating feature module: ${featName}...`);

// 1. Run Nx generator
console.log('1. Running Nx generator...');
execSync(
  `npx nx g @nx/react:library ${featName} --directory=${moduleDir} --bundler=none --linter=eslint --unitTestRunner=none --component=false`,
  { stdio: 'inherit' }
);

// 2. Simplify project.json to minimal format and remove local eslint config
console.log('2. Simplifying project.json...');
const projectJsonPath = path.join(moduleDir, 'project.json');
const projectJson = {
  name: featName,
  tags: ['scope:feature'],
  targets: {
    build: {
      options: {
        main: `${moduleDir}/src/index.ts`
      }
    }
  },
  implicitDependencies: ['utils', 'ux', 'app-framework']
};
fs.writeFileSync(projectJsonPath, JSON.stringify(projectJson, null, 2) + '\n');

// Remove local eslint config if it exists (use root config)
const localEslintConfig = path.join(moduleDir, 'eslint.config.mjs');
if (fs.existsSync(localEslintConfig)) {
  fs.unlinkSync(localEslintConfig);
}

// Fix tsconfig.json structure (Nx generator creates different structure)
console.log('2b. Fixing tsconfig.json structure...');
const tsconfigPath = path.join(moduleDir, 'tsconfig.json');
const tsconfig = {
  extends: '../../tsconfig.json',
  compilerOptions: {
    outDir: './dist',
    composite: true,
    jsx: 'react-jsx'
  },
  include: ['src/**/*'],
  exclude: ['node_modules', 'dist'],
  references: [
    { path: '../utils' },
    { path: '../ux' },
    { path: '../app-framework' }
  ]
};
fs.writeFileSync(tsconfigPath, JSON.stringify(tsconfig, null, 2) + '\n');

// 3. Update tsconfig.base.json paths and tsconfig.json references
console.log('3. Updating TypeScript configs...');
// Update paths in tsconfig.base.json
const baseTsconfig = JSON.parse(fs.readFileSync('tsconfig.base.json', 'utf8'));
if (!baseTsconfig.compilerOptions) {
  baseTsconfig.compilerOptions = {};
}
if (!baseTsconfig.compilerOptions.paths) {
  baseTsconfig.compilerOptions.paths = {};
}
baseTsconfig.compilerOptions.paths[`@app/${featName}`] = [`./${moduleDir}/src`];
fs.writeFileSync('tsconfig.base.json', JSON.stringify(baseTsconfig, null, 2) + '\n');

// Update references in tsconfig.json
const rootTsconfig = JSON.parse(fs.readFileSync('tsconfig.json', 'utf8'));
if (!rootTsconfig.references) {
  rootTsconfig.references = [];
}
// Check if reference already exists
const refExists = rootTsconfig.references.some(ref => ref.path === `./${moduleDir}`);
if (!refExists) {
  rootTsconfig.references.push({ path: `./${moduleDir}` });
  fs.writeFileSync('tsconfig.json', JSON.stringify(rootTsconfig, null, 2) + '\n');
}

// 4. Update vite.config.ts
console.log('4. Updating vite.config.ts...');
let viteConfig = fs.readFileSync('vite.config.ts', 'utf8');
const aliasLine = `      '@app/${featName}': path.resolve(__dirname, './${moduleDir}/src'),`;
// Insert before the closing brace of alias object
viteConfig = viteConfig.replace(
  /(@app\/feat-invoice.*?),\s*(\n\s+)\},/s,
  `$1,\n$2${aliasLine}$2},`
);
fs.writeFileSync('vite.config.ts', viteConfig);

// 5. Create component file
console.log('5. Creating component...');
const componentPath = path.join(moduleDir, 'src', `${viewName}.tsx`);
const componentContent = `import React from 'react';
import { Page, Label, Button } from '@app/ux';

export const ${viewName}: React.FC = () => {
  return (
    <Page title="${displayName} View">
      <div>
        <Label>Content</Label>
        <p>${displayName} content here</p>
        <Button onClick={() => alert('Action')}>Action</Button>
      </div>
    </Page>
  );
};
`;
fs.writeFileSync(componentPath, componentContent);

// 6. Update index.ts
console.log('6. Updating index.ts...');
const indexPath = path.join(moduleDir, 'src', 'index.ts');
fs.writeFileSync(indexPath, `export { ${viewName} } from './${viewName}';\n`);

// 7. Register module
console.log('7. Registering module...');
let registerModules = fs.readFileSync('apps/src/registerModules.ts', 'utf8');
const registration = `\n  // Register ${displayName} module
  moduleRegistry.register({
    name: '${displayName}',
    route: '${routeName}',
    loader: () => import('@app/${featName}').then((mod) => ({ default: mod.${viewName} })) as Promise<{ default: React.ComponentType }>,
  });`;
registerModules = registerModules.replace(
  /(\s+});\s*$/,
  `${registration}$1};`
);
fs.writeFileSync('apps/src/registerModules.ts', registerModules);

// 8. Run sync (optional - will auto-sync on build if needed)
console.log('8. Syncing TypeScript references...');
try {
  execSync('npm run sync', { stdio: 'inherit' });
} catch (error) {
  console.log('⚠️  Sync had an issue (this is okay - references will sync on build)');
}

console.log(`\n✅ Feature module ${featName} created successfully!`);
console.log(`\nNext steps:`);
console.log(`- Edit ${componentPath} to implement your feature`);
console.log(`- Run 'npm run dev' to test`);
console.log(`- Navigate to ${routeName} in the app`);

function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

