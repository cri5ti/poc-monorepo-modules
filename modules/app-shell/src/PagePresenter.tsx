import React, { Suspense, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { moduleRegistry } from '@app/app-framework';
import { Page } from '@app/ux';

export const PagePresenter: React.FC = () => {
  const location = useLocation();
  const [Component, setComponent] = useState<React.ComponentType | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const module = moduleRegistry.get(location.pathname);
    if (!module) {
      setComponent(null);
      return;
    }

    setLoading(true);
    setError(null);
    module
      .loader()
      .then((mod) => {
        setComponent(() => mod.default);
        setLoading(false);
      })
      .catch((err: unknown) => {
        setError(err instanceof Error ? err.message : 'Unknown error');
        setLoading(false);
      });
  }, [location.pathname]);

  if (loading) {
    return <Page title="Loading...">Loading module...</Page>;
  }

  if (error) {
    return <Page title="Error">Failed to load module: {error}</Page>;
  }

  if (!Component) {
    return <Page title="Not Found">Module not found for route: {location.pathname}</Page>;
  }

  return (
    <Suspense fallback={<Page title="Loading...">Loading...</Page>}>
      <Component />
    </Suspense>
  );
};

