import React from 'react';

export interface PageProps {
  children: React.ReactNode;
  title?: string;
}

export const Page: React.FC<PageProps> = ({ children, title }) => {
  return (
    <div style={{ padding: '20px' }}>
      {title && <h1>{title}</h1>}
      {children}
    </div>
  );
};

