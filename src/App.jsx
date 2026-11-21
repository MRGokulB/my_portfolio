import { HashRouter as Router, Navigate, Routes, Route } from 'react-router-dom';
import Layout from './components/archive/ArchiveLayout';
import HomePage from './components/optic/FieldHome';
import AboutPage from './pages/archive/ArchiveAbout';
import WorksPage from './pages/archive/ArchiveWork';
import ContactPage from './pages/archive/ArchiveContact';
import ProjectPage from './pages/archive/ArchiveStudy';
import './styles/archive-pages.css';
import './styles/cinema-shell.css';
import './styles/cinema-pages.css';
import './styles/optic-home.css';
import './styles/optic-pages.css';
import './styles/handoffs.css';
import { MotionConfig } from 'framer-motion';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="works" element={<WorksPage />} />
            <Route path="works/javascript-universe" element={<Navigate to="/works" replace />} />
            <Route path="works/:slug" element={<ProjectPage />} />
            <Route path="contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Route>
        </Routes>
      </Router>
    </MotionConfig>
  );
}

export default App;
