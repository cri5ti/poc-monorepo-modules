import React from 'react';
import { Page, Label, Button } from '@app/ux';
import { formatCurrency, formatDate } from '@app/utils';

export const InvoiceView: React.FC = () => {
  return (
    <Page title="Invoice View">
      <div>
        <Label>Invoice Number</Label>
        <p>INV-2024-001</p>
        
        <Label>Date</Label>
        <p>{formatDate(new Date())}</p>
        
        <Label>Amount</Label>
        <p>{formatCurrency(450.75)}</p>
        
        <Label>Status</Label>
        <p>Paid</p>
        
        <Button onClick={() => alert('Download invoice')}>Download</Button>
      </div>
    </Page>
  );
};

