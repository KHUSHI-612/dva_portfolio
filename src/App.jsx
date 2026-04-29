import React from 'react';
import './index.css';
import Sidebar from './components/Sidebar';
import MainContent from './components/MainContent';

function App() {
  return (
    <div className="layout-container">
      <Sidebar />
      <MainContent />
    </div>
  );
}

export default App;
