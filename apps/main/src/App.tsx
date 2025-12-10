import React from 'react';
import { Sidebar, PagePresenter } from '@monorepo-mods/app-shell';

export const App: React.FC = () => {
  return (
    <div style={{ display: 'flex', height: '100vh' }}>
      <Sidebar />
      <div style={{ flex: 1, overflow: 'auto' }}>
        <PagePresenter />
      </div>
    </div>
  );
};

