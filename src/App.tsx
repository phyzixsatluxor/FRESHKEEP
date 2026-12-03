import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomePage } from './pages/HomePage';
import { DashboardPage } from './pages/DashboardPage';
import { ChartsSection } from './components/ChartsSection';
import { ExperimentalSection } from './components/ExperimentalSection';
import { AboutProjectSection } from './components/AboutProjectSection';
import { TechnologySection } from './components/TechnologySection';
import { TeamSection } from './components/TeamSection';
import { Footer } from './components/Footer';
import { useSensorReadings } from './hooks/useSensorReadings';

export function App() {
  const [activeSection, setActiveSection] = useState('home');
  const {
    range,
    setRange,
    supportedRanges,
    latest,
    series,
    totalCount,
    loading,
    refreshing,
    error,
    lastSyncedAt,
    realtimeActive,
    connectionInfo,
    refresh
  } = useSensorReadings('all');

  const navigateTo = (id: string) => {
    setActiveSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-slate-100">
      <Navbar activeSection={activeSection} onNavigate={navigateTo} />

      <main className="mx-auto max-w-7xl space-y-20 px-4 py-8 sm:px-6 lg:px-8">
        <HomePage onNavigate={navigateTo} />

        <DashboardPage
          latest={latest}
          loading={loading}
          refreshing={refreshing}
          error={error}
          lastSyncedAt={lastSyncedAt}
          realtimeActive={realtimeActive}
          totalCount={totalCount}
          connectionInfo={connectionInfo}
          onRefresh={refresh}
        />

        <ChartsSection
          series={series}
          range={range}
          supportedRanges={supportedRanges}
          onRangeChange={setRange}
          loading={loading}
        />

        <ExperimentalSection />

        <AboutProjectSection />

        <TechnologySection />

        <TeamSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
