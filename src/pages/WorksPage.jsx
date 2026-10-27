import React, { useEffect } from 'react';
import WorksDirectory from '../components/sections/WorksDirectory';

const WorksPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="flex flex-col w-full bg-[var(--color-paper)] min-h-screen">
      <WorksDirectory />
    </div>
  );
};

export default WorksPage;
