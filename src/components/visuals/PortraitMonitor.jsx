import { MapPin } from 'lucide-react';
import { useRef, useState } from 'react';

const channels = ['Colour', 'Monochrome', 'Phosphor'];

// Brass bat-handle toggle drawn over each of the set's own switches.
function Toggle() {
  return (
    <svg viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="11.5" fill="url(#crt-nut)" stroke="#5a3c12" strokeWidth="1" />
      <circle cx="20" cy="20" r="6.5" fill="#3a2a12" opacity="0.55" />
      <g className="crt-lever">
        <rect x="17.4" y="3" width="5.2" height="17" rx="2.6" fill="url(#crt-lever)" stroke="#55524c" strokeWidth="0.6" />
        <circle cx="20" cy="4.4" r="3.6" fill="url(#crt-lever)" stroke="#55524c" strokeWidth="0.6" />
      </g>
    </svg>
  );
}

export default function PortraitMonitor() {
  const [channel, setChannel] = useState(0);
  const switches = useRef([]);
  const base = import.meta.env.BASE_URL;

  function tune(next) {
    const value = (next + channels.length) % channels.length;
    setChannel(value);
    switches.current[value]?.focus();
  }

  function onKeyDown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      tune(channel + step);
    }
  }

  return (
    <figure className="portrait-monitor">
      <div className="portrait-rig">
        <img
          className="portrait-cabinet"
          src={base + 'assets/studio/monitor-960.webp'}
          srcSet={base + 'assets/studio/monitor-540.webp 540w, ' + base + 'assets/studio/monitor-960.webp 960w'}
          sizes="(max-width: 760px) 90vw, 42vw"
          width="960"
          height="723"
          alt=""
          loading="lazy"
        />
        <div className="portrait-screen" data-channel={channel}>
          <img
            key={channel}
            src={base + 'profile.jpg'}
            width="896"
            height="1200"
            loading="lazy"
            alt={'Gangaprasad Boddawar, shown in ' + channels[channel].toLowerCase()}
          />
        </div>
        <svg className="crt-defs" width="0" height="0" aria-hidden="true" focusable="false">
          <defs>
        <radialGradient id="crt-nut" cx="38%" cy="32%" r="70%">
          <stop offset="0" stopColor="#fff1c9" />
          <stop offset="0.45" stopColor="#c8953f" />
          <stop offset="1" stopColor="#6e4a17" />
        </radialGradient>
        <linearGradient id="crt-lever" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#8d8a84" />
          <stop offset="0.45" stopColor="#f6f4ef" />
          <stop offset="1" stopColor="#7a776f" />
        </linearGradient>
      </defs>
        </svg>
        <div className="crt-switches" role="radiogroup" aria-label="Portrait channel" onKeyDown={onKeyDown}>
          {channels.map((label, i) => (
            <button
              key={label}
              ref={(el) => {
                switches.current[i] = el;
              }}
              type="button"
              role="radio"
              className="crt-switch"
              style={{ '--slot': i - 1 }}
              aria-checked={channel === i}
              aria-label={label}
              title={label}
              tabIndex={channel === i ? 0 : -1}
              onClick={() => setChannel(i)}
            >
              <Toggle />
            </button>
          ))}
        </div>
      </div>
      <figcaption>
        <span className="portrait-place">
          <MapPin size={14} aria-hidden="true" /> Nanded, India
        </span>
        <span className="portrait-channel" aria-live="polite">
          Channel {channel + 1}: <strong>{channels[channel]}</strong>
        </span>
        <span className="portrait-hint">Flip a switch on the set to change the picture.</span>
      </figcaption>
    </figure>
  );
}
