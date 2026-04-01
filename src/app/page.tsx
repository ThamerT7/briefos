'use client';
import React from 'react';
import { AppProvider, useApp } from '@/store';
import Sidebar from '@/components/Layout/Sidebar';
import Header from '@/components/Layout/Header';
import Dashboard from '@/components/Dashboard/Dashboard';
import BriefBuilder from '@/components/BriefBuilder/BriefBuilder';
import BriefsList from '@/components/Briefs/BriefsList';
import ProjectsView from '@/components/Projects/ProjectsView';
import TeamView from '@/components/Team/TeamView';
import TrafficView from '@/components/Traffic/TrafficView';
import WorkflowsView from '@/components/Workflows/WorkflowsView';
import QualityView from '@/components/Quality/QualityView';
import AlertsView from '@/components/Alerts/AlertsView';
import CollaborationView from '@/components/Collaboration/CollaborationView';
import ReportsView from '@/components/Reports/ReportsView';
import AIEnhancerView from '@/components/AIEnhancer/AIEnhancerView';

function AppContent() {
  const { state } = useApp();
  const { currentView, sidebarOpen } = state;

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'brief-builder': return <BriefBuilder />;
      case 'ai-enhancer': return <AIEnhancerView />;
      case 'briefs': return <BriefsList />;
      case 'projects': return <ProjectsView />;
      case 'team': return <TeamView />;
      case 'traffic': return <TrafficView />;
      case 'workflows': return <WorkflowsView />;
      case 'quality': return <QualityView />;
      case 'alerts': return <AlertsView />;
      case 'collaboration': return <CollaborationView />;
      case 'reports': return <ReportsView />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen" style={{ background: 'var(--bg-primary)' }}>
      <Sidebar />
      <Header />
      <main
        className="transition-all duration-300 pt-20 pb-8 px-6"
        style={{ marginRight: sidebarOpen ? '256px' : '80px' }}
      >
        {renderView()}
      </main>
    </div>
  );
}

export default function Home() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
