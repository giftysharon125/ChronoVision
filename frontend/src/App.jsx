import React from 'react';
import { ForensicProvider, useForensic } from './context/ForensicContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import VideoUpload from './pages/VideoUpload';
import CameraManagement from './pages/CameraManagement';
import ClockSync from './pages/ClockSync';
import AIDetection from './pages/AIDetection';
import TimelineView from './pages/TimelineView';
import InvestigationAssistant from './pages/InvestigationAssistant';
import EvidenceViewer from './pages/EvidenceViewer';

function MainContent() {
  const { activeTab } = useForensic();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'upload':
        return <VideoUpload />;
      case 'cameras':
        return <CameraManagement />;
      case 'clocksync':
        return <ClockSync />;
      case 'detection':
        return <AIDetection />;
      case 'timeline':
        return <TimelineView />;
      case 'assistant':
        return <InvestigationAssistant />;
      case 'evidence':
        return <EvidenceViewer />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 lg:p-8 bg-slate-50 dark:bg-[#080b11] transition-colors">
      <div className="max-w-7xl mx-auto">
        {renderActivePage()}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ForensicProvider>
      <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-[#080b11] text-slate-900 dark:text-slate-100 transition-colors">
        <Navbar />
        <div className="flex-1 flex overflow-hidden">
          <Sidebar />
          <MainContent />
        </div>
      </div>
    </ForensicProvider>
  );
}
