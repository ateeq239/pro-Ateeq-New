import React from 'react';
import { Router, Route } from './components/utils/Router';
import { Navigation } from './components/common/Navigation';
import { Footer } from './components/common/Footer';
import { HomePage } from './pages/HomePage';
import { ServicesPage } from './pages/ServicePage';
import { WorkPage } from './pages/WorkPAge';
import { ContactPage } from './pages/Contact';
import { ResumePage } from './pages/ResumePage';

export default function App() {
  return (
    <div className="bg-slate-950 text-white">
      <Navigation />
      <Router>
        <Route path="/"><HomePage /></Route>
        <Route path="/services"><ServicesPage /></Route>
        <Route path="/work"><WorkPage /></Route>
        <Route path="/contact"><ContactPage /></Route>
        <Route path="/resume"><ResumePage /></Route>
  
      </Router>
      <Footer />
    </div>
  );
}