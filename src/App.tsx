import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { MainLayout } from './components/Layout/MainLayout';
import { Dashboard } from './pages/Dashboard';
import { Users } from './pages/Users';
import { Clients } from './pages/Clients';
import { NewClient } from './pages/NewClient';
import { Campaigns } from './pages/Campaigns';
import './styles/globals.css';
import './styles/animations.css';

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/users" element={<Users />} />
          <Route path="/clients" element={<Clients />} />
          <Route path="/clients/new" element={<NewClient />} />
          <Route path="/campaigns" element={<Campaigns />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
