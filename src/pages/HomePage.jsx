import { useState } from 'react';
import HeroPortraitStage from '../components/atelier/HeroPortraitStage';
import PendulumSplitStage from '../components/atelier/PendulumSplitStage';
import HelixProjectsStage from '../components/atelier/HelixProjectsStage';
import CurvedProjectStream from '../components/atelier/CurvedProjectStream';
import FrostedFolio from '../components/atelier/FrostedFolio';
import GlassArchitectureCube from '../components/atelier/GlassArchitectureCube';
import ExperienceLedger from '../components/atelier/ExperienceLedger';
import ClosingAtelier from '../components/atelier/ClosingAtelier';
import ProjectInspectorModal from '../components/atelier/ProjectInspectorModal';

export default function HomePage() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <HeroPortraitStage />
      <PendulumSplitStage />
      <HelixProjectsStage onSelectProject={setSelectedProject} />
      <CurvedProjectStream onSelectProject={setSelectedProject} />
      <FrostedFolio onSelectProject={setSelectedProject} />
      <GlassArchitectureCube />
      <ExperienceLedger />
      <ClosingAtelier />
      <ProjectInspectorModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </>
  );
}
