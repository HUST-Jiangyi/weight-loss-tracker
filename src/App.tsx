import { useState } from 'react';
import { useApp } from './context';
import TodayPage from './pages/TodayPage';
import RecordPage from './pages/RecordPage';
import HistoryPage from './pages/HistoryPage';
import ProfilePage from './pages/ProfilePage';
import WelcomePage from './pages/WelcomePage';

type Page = 'today' | 'record' | 'history' | 'profile';

export default function App() {
  const { profile, loading } = useApp();
  const [page, setPage] = useState<Page>('today');
  const [recordTab, setRecordTab] = useState<'intake' | 'exercise'>('intake');

  if (loading) return <div className="loading-screen">加载中...</div>;
  if (!profile) return <WelcomePage />;

  const goToRecord = (tab: 'intake' | 'exercise' = 'intake') => {
    setRecordTab(tab);
    setPage('record');
  };

  return (
    <>
      {page === 'today' && (
        <TodayPage
          onAddIntake={() => goToRecord('intake')}
          onAddExercise={() => goToRecord('exercise')}
        />
      )}
      {page === 'record' && <RecordPage initialTab={recordTab} onBack={() => setPage('today')} />}
      {page === 'history' && <HistoryPage />}
      {page === 'profile' && <ProfilePage />}

      {/* Bottom Nav */}
      <nav className="bottom-nav">
        <button className={`nav-item ${page === 'today' ? 'active' : ''}`} onClick={() => setPage('today')}>
          <span className="nav-icon">📊</span>
          <span>今日</span>
        </button>
        <button className={`nav-item ${page === 'record' ? 'active' : ''}`} onClick={() => goToRecord('intake')}>
          <span className="nav-icon">🍽️</span>
          <span>记录</span>
        </button>
        <button className={`nav-item ${page === 'history' ? 'active' : ''}`} onClick={() => setPage('history')}>
          <span className="nav-icon">📅</span>
          <span>历史</span>
        </button>
        <button className={`nav-item ${page === 'profile' ? 'active' : ''}`} onClick={() => setPage('profile')}>
          <span className="nav-icon">👤</span>
          <span>我的</span>
        </button>
      </nav>
    </>
  );
}
