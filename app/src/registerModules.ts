import React from 'react';
import { moduleRegistry } from '@app/app-framework';

export const registerModules = () => {
  // Register customer module
  moduleRegistry.register({
    name: 'Customer',
    route: '/customer',
    loader: () => import('@app/feat-customer').then((mod) => ({ default: mod.CustomerView })) as Promise<{ default: React.ComponentType }>,
  });

  // Register invoice module
  moduleRegistry.register({
    name: 'Invoice',
    route: '/invoice',
    loader: () => import('@app/feat-invoice').then((mod) => ({ default: mod.InvoiceView })) as Promise<{ default: React.ComponentType }>,
  });
  // Register Projects module
  moduleRegistry.register({
    name: 'Projects',
    route: '/projects',
    loader: () => import('@app/feat-projects').then((mod) => ({ default: mod.ProjectsView })) as Promise<{ default: React.ComponentType }>,
  });
};