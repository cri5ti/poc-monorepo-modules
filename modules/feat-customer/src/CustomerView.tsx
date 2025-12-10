import React from 'react';
import { Page, Label, Button } from '@monorepo-mods/ux';
import { formatCurrency } from '@monorepo-mods/utils';

export const CustomerView: React.FC = () => {
  return (
    <Page title="Customer View">
      <div>
        <Label>Customer Name</Label>
        <p>John Doe</p>
        
        <Label>Email</Label>
        <p>john.doe@example.com</p>
        
        <Label>Total Orders</Label>
        <p>{formatCurrency(1250.50)}</p>
        
        <Button onClick={() => alert('Edit customer')}>Edit</Button>
      </div>
    </Page>
  );
};

