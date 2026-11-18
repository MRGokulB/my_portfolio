import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/archive/ArchiveLayout';
import Cover from './components/cinema/Cover';
import Reel from './components/cinema/Reel';
import AboutPage from './pages/archive/ArchiveAbout';
import WorksPage from './pages/archive/ArchiveWork';
import ContactPage from './pages/archive/ArchiveContact';
import ProjectPage from './pages/archive/ArchiveStudy';
import './styles/archive-pages.css';
import './styles/cinema-shell.css';
import './styles/cinema-pages.css';
import { MotionConfig } from 'framer-motion';

function HomePage() {
  return <><Cover /><Reel /></>;
}

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<HomePage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="works" element={<WorksPage />} />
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
