import './App.css';
import { useState } from 'react';
import SidebarButtons from './components/SidebarButtons';
import GamePage from './pages/GamePage';
import TestPage from './pages/TestPage';
import Dialog from './components/dialog/Dialog';
import ErrorToast from './components/error/ErrorToast';
import TopMenu from './components/TopMenu';

function App() {
  const [currentPage, setCurrentPage] = useState('game');

  const navigateTo = (page: string) => {
    setCurrentPage(page);
  };

  return (
    <>
      <TopMenu />
      <div className="app-container">
        <SidebarButtons onNavigate={navigateTo} />
        <div className="page-content">
          {currentPage === 'game' ? <GamePage /> : <TestPage onBack={() => setCurrentPage('game')} />}
        </div>
      </div>
      <Dialog/>
      <ErrorToast />
    </>
  );
}

export default App;
