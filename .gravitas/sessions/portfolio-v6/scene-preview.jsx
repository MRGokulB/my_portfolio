import { createRoot } from 'react-dom/client';
import { useState } from 'react';
import PathSculpture from '/src/components/signal/PathSculpture.jsx';
export default function Preview() {
  const [stage, setStage] = useState(0);
  return (
    <main
      style={{
        maxWidth: 1200,
        margin: '0 auto',
        background: '#f5f6f8',
        fontFamily: 'system-ui',
        padding: 30,
      }}
    >
      <h1>The whole path</h1>
      <PathSculpture activeStage={stage} onStageChange={setStage} />
    </main>
  );
}
createRoot(document.getElementById('root')).render(<Preview />);
