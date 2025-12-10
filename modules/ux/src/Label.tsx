import React from 'react';

export interface LabelProps {
  children: React.ReactNode;
  htmlFor?: string;
}

export const Label: React.FC<LabelProps> = ({ children, htmlFor }) => {
  return (
    <label
      htmlFor={htmlFor}
      style={{
        display: 'block',
        marginBottom: '4px',
        fontWeight: '500',
      }}
    >
      {children}
    </label>
  );
};

