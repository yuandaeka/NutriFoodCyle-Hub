import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MainLayout from './layout/MainLayout';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Marketplace from './pages/Marketplace';
import Education from './pages/Education';
import Community from './pages/Community';
import { AppProvider } from './context/AppContext';
import { MotionConfig } from 'framer-motion';

function App() {
  return (
    <AppProvider>
      <MotionConfig reducedMotion="user">
        <Router>
          <Routes>
            <Route path="/" element={<MainLayout />}>
              <Route index element={<Home />} />
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="marketplace" element={<Marketplace />} />
              <Route path="community" element={<Community />} />
              <Route path="education" element={<Education />} />
            </Route>
          </Routes>
        </Router>
      </MotionConfig>
    </AppProvider>
  );
}

export default App;
