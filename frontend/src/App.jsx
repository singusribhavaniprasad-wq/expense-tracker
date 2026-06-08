import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Sidebar from './components/Layout/Sidebar';
import Topbar from './components/Layout/Topbar';
import Dashboard from './components/Dashboard/Dashboard';
import Expenses from './components/Expenses/Expenses';
import Upload from './components/Expenses/Upload';
import Insights from './components/Insights/Insights';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <div className="app-layout">
        <Sidebar />
        <Topbar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/expenses" element={<Expenses />} />
            <Route path="/upload" element={<Upload />} />
            <Route path="/insights" element={<Insights />} />
          </Routes>
        </main>
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#1c2028',
            color: '#eef0f5',
            border: '1px solid #2e3444',
            fontSize: '13.5px',
            fontFamily: "'DM Sans', sans-serif",
            borderRadius: '8px',
            boxShadow: '0 8px 32px rgba(0,0,0,0.5)',
          },
          success: {
            iconTheme: { primary: '#34c97e', secondary: '#1c2028' },
          },
          error: {
            iconTheme: { primary: '#f05555', secondary: '#1c2028' },
          },
        }}
      />
    </BrowserRouter>
  );
}

export default App;
