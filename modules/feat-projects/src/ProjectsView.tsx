import React from 'react';
import { Page, Label, Button } from '@app/ux';

export const ProjectsView: React.FC = () => {
  return (
    <Page title="Projects View">
      <div>
        <Label>Content</Label>
        <p>Projects content here</p>
        <Button onClick={() => alert('Action')}>Action</Button>
      </div>
    </Page>
  );
};
