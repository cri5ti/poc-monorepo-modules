import React from 'react';
import { moduleRegistry } from '@monorepo-mods/app-framework';

export const registerModules = () => {
  // Register customer module
  moduleRegistry.register({
    name: 'Customer',
    route: '/customer',
    loader: () => import('@monorepo-mods/feat-customer').then((mod) => ({ default: mod.CustomerView })) as Promise<{ default: React.ComponentType }>,
  });

  // Register invoice module
  moduleRegistry.register({
    name: 'Invoice',
    route: '/invoice',
    loader: () => import('@monorepo-mods/feat-invoice').then((mod) => ({ default: mod.InvoiceView })) as Promise<{ default: React.ComponentType }>,
  });
};

