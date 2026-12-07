import { useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';

// Copies text and announces the result politely; falls back to an href (mailto/share) if blocked.
// The live region sits beside the button so the status never leaks into the button's name.
export default function CopyButton({ text, label, done = 'Copied', className = '', fallbackHref }) {
  const [status, setStatus] = useState('');
  const timer = useRef();
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const copy = async () => {
    window.clearTimeout(timer.current);
    try {
      await navigator.clipboard.writeText(text);
      setStatus(done);
    } catch {
      if (fallbackHref) window.location.href = fallbackHref;
      setStatus('Copy unavailable');
    }
    timer.current = window.setTimeout(() => setStatus(''), 2400);
  };

  return (
    <>
      <button type="button" className={`copy-button ${className}`} onClick={copy}>
        {status === done ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
        <span aria-hidden={status === done}>{status === done ? done : label}</span>
        {status === done && <span className="sr-only">{label}</span>}
      </button>
      <span className="sr-only" role="status">
        {status}
      </span>
    </>
  );
}
