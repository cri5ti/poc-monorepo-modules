import React from 'react';

export interface ModuleMetadata {
  name: string;
  route: string;
  loader: ModuleLoader;
}

export type ModuleLoader = () => Promise<{ default: React.ComponentType }>;

export class ModuleRegistry {
  private modules = new Map<string, ModuleMetadata>();

  register(metadata: ModuleMetadata): void {
    this.modules.set(metadata.route, metadata);
  }

  get(route: string): ModuleMetadata | undefined {
    return this.modules.get(route);
  }

  getAll(): ModuleMetadata[] {
    return Array.from(this.modules.values());
  }
}

export const moduleRegistry = new ModuleRegistry();

