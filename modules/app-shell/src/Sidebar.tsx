import React from 'react';
import { useRouter } from '@app/app-framework';
import { moduleRegistry } from '@app/app-framework';

export const Sidebar: React.FC = () => {
  const { navigate, pathname } = useRouter();
  const modules = moduleRegistry.getAll();

  return (
    <div
      style={{
        width: '200px',
        height: '100vh',
        backgroundColor: '#f5f5f5',
        padding: '20px',
        borderRight: '1px solid #ddd',
      }}
    >
      <h2 style={{ marginTop: 0 }}>Navigation</h2>
      <nav>
        {modules.map((module) => (
          <div
            key={module.route}
            onClick={() => {
              void navigate(module.route);
            }}
            style={{
              padding: '10px',
              cursor: 'pointer',
              backgroundColor: pathname === module.route ? '#007bff' : 'transparent',
              color: pathname === module.route ? 'white' : 'black',
              marginBottom: '4px',
              borderRadius: '4px',
            }}
          >
            {module.name}
          </div>
        ))}
      </nav>
    </div>
  );
};

