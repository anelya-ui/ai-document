import React from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface LayoutProps {
  children: React.ReactNode;
  title?: string;
  subtitle?: string;
  breadcrumbs?: BreadcrumbItem[];
  showBackButton?: boolean;
  showAddButton?: boolean;
  addButtonText?: string;
  onAddClick?: () => void;
  hideHeader?: boolean;
}

export const Layout: React.FC<LayoutProps> = ({ children, title, subtitle, breadcrumbs, showBackButton, showAddButton, addButtonText, onAddClick, hideHeader }) => {
  return (
    <div className="flex h-screen bg-slate-50">
      <Sidebar />
      <div className="flex-1 ml-60 flex flex-col overflow-hidden">
        {!hideHeader && (
          <Header
            title={title}
            subtitle={subtitle}
            breadcrumbs={breadcrumbs}
            showBackButton={showBackButton}
            showAddButton={showAddButton}
            addButtonText={addButtonText}
            onAddClick={onAddClick}
          />
        )}
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">{children}</div>
        </main>
      </div>
    </div>
  );
};
