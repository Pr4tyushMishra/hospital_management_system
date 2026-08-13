import React from 'react';
import { Outlet } from 'react-router-dom';
import PublicHeader from './PublicHeader';
import PublicFooter from './PublicFooter';
import ErrorBoundary from '../../core/ErrorBoundary';

export const PublicLayout = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <PublicHeader />
      <main style={{ flex: 1 }}>
        <ErrorBoundary level="page">
          <Outlet />
        </ErrorBoundary>
      </main>
      <PublicFooter />
    </div>
  );
};

export default PublicLayout;
