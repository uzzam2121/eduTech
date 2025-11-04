import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navigation from './components/Navigation';
import PageFooter from './components/PageFooter';
import Home from './pages/Home';
import Analytics from './pages/Analytics';
import Courses from './pages/Courses';
import Planner from './pages/Planner';
import Insights from './pages/Insights';

function AppRoutes() {
  const location = useLocation();
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/analytics" element={<Analytics />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/planner" element={<Planner />} />
        <Route path="/insights" element={<Insights />} />
      </Routes>
    </AnimatePresence>
  );
}

function App() {
  return (
    <Router>
      <div className="min-h-screen overflow-x-hidden">
        <div className="container mx-auto px-2 sm:px-3 md:px-4 py-2 sm:py-3 md:py-4 max-w-7xl">
          <Navigation />
          <AppRoutes />
          <PageFooter />
        </div>
      </div>
    </Router>
  );
}

export default App;

