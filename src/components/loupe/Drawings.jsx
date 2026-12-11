// Hand-drawn "beneath" layers, aligned to each surface image's own pixel grid.
// Labels restate projectRecords.js / portfolio.js; nothing here is a measurement.

function Arrow({ x1, y1, x2, y2, head = 9 }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const p = (d, s) => `${x2 - head * Math.cos(a + s * d)},${y2 - head * Math.sin(a + s * d)}`;
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      <polygon className="bn-fill" points={`${x2},${y2} ${p(0.45, 1)} ${p(0.45, -1)}`} />
    </g>
  );
}

function Node({ x, y, w, h = 40, children, r = 9, className = '' }) {
  return (
    <g>
      <rect className={'bn-node ' + className} x={x - w / 2} y={y - h / 2} width={w} height={h} rx={r} />
      <text className="bn-node-text" x={x} y={y + 6} textAnchor="middle">
        {children}
      </text>
    </g>
  );
}

const T = ({ x, y, children, size = 'label', anchor = 'middle' }) => (
  <text className={'bn-' + size} x={x} y={y} textAnchor={anchor}>
    {children}
  </text>
);

function Frame({ w, h, children, legend = true, note = 'Reconstructed from project records. Not to scale.' }) {
  return (
    <svg className="beneath-svg" viewBox={`0 0 ${w} ${h}`} aria-hidden="true" focusable="false">
      <rect className="bn-bg" width={w} height={h} />
      <g className="bn-dots">
        {Array.from({ length: Math.ceil(h / 36) }, (_, row) => (
          <line key={row} x1="18" y1={18 + row * 36} x2={w} y2={18 + row * 36} />
        ))}
      </g>
      {children}
      {legend && (
        <g className="bn-legend" transform={`translate(28 ${h - 30})`}>
          {[
            ['interface', 'Interface'],
            ['intelligence', 'Intelligence'],
            ['infrastructure', 'Infrastructure'],
          ].map(([key, label], i) => (
            <g key={key} className={'bn-' + key} transform={`translate(${i * 168} 0)`}>
              <circle className="bn-fill" cx="6" cy="-5" r="6" />
              <text className="bn-label" x="20" y="0">
                {label}
              </text>
            </g>
          ))}
        </g>
      )}
      <text className="bn-label bn-dim" x={w - 28} y={h - 30} textAnchor="end">
        {note}
      </text>
    </svg>
  );
}

export function EnclaviaBeneath() {
  return (
    <Frame w={1440} h={900}>
      <g className="bn-ghost">
        <rect x="0" y="26" width="1440" height="68" />
        <rect x="112" y="42" width="134" height="36" rx="8" />
        <rect x="380" y="54" width="450" height="12" rx="6" />
        <rect x="973" y="42" width="160" height="36" rx="8" />
        <rect x="168" y="175" width="487" height="145" rx="4" />
        <rect x="168" y="342" width="497" height="10" rx="5" />
        <rect x="168" y="372" width="470" height="10" rx="5" />
        <rect x="168" y="402" width="410" height="10" rx="5" />
        <rect x="168" y="468" width="178" height="46" rx="6" />
        <rect x="769" y="133" width="502" height="376" rx="14" />
        <line x1="0" y1="610" x2="1440" y2="610" />
        <rect x="455" y="728" width="530" height="54" rx="4" />
        <rect x="1120" y="560" width="290" height="290" rx="14" />
      </g>
      <g className="bn-ghost-labels">
        <T x={20} y={20} anchor="start">header</T>
        <T x={176} y={160} anchor="start">hero copy</T>
        <T x={779} y={124} anchor="start">topology card</T>
        <T x={20} y={600} anchor="start">sections below the fold</T>
        <T x={1128} y={552} anchor="start">assistant widget</T>
      </g>
      <g className="bn-route">
        <path d="M432 392V404M482 477H700V120H1086V75" />
        <T x={708} y={300} anchor="start">
          record sequence: prerender, package, deploy
        </T>
      </g>

      <g className="bn-interface">
        <path className="bn-stroke" d="M160 196v-30h30M663 196v-30h-30M160 300v30h30M663 300v30h-30" />
        <T x={318} y={214} size="tag" anchor="start">
          {'<h1>'}
        </T>
        <T x={432} y={252} size="title">
          static HTML
        </T>
        <T x={432} y={280}>rendered at build time</T>
        <T x={350} y={346}>React page</T>
        <Arrow x1={410} y1={341} x2={452} y2={341} />
        <T x={486} y={346}>HTML</T>
        <T x={432} y={378} size="label bn-dim">
          readable on the first request
        </T>
      </g>

      <g className="bn-infrastructure">
        <T x={437} y={414}>built frontend</T>
        <Arrow x1={437} y1={421} x2={437} y2={440} />
        <rect className="bn-node" x="392" y="446" width="90" height="18" rx="4" />
        <rect className="bn-node" x="392" y="468" width="90" height="18" rx="4" />
        <rect className="bn-node" x="392" y="490" width="90" height="18" rx="4" />
        <T x={437} y={538} size="title-s">
          nginx + brotli
        </T>
        <T x={437} y={562}>container image</T>
      </g>

      <g className="bn-infrastructure">
        <Node x={1138} y={60} w={74} h={30} r={6}>
          image
        </Node>
        <Arrow x1={1177} y1={60} x2={1194} y2={60} head={7} />
        <Node x={1252} y={60} w={110} h={30} r={6}>
          Cloud Build
        </Node>
        <Arrow x1={1309} y1={60} x2={1326} y2={60} head={7} />
        <Node x={1376} y={60} w={92} h={30} r={6} className="bn-solid">
          Cloud Run
        </Node>
        <T x={1252} y={120}>container to running service</T>
      </g>

      <g className="bn-intelligence">
        <T x={898} y={330} anchor="start">
          request
        </T>
        <Arrow x1={884} y1={341} x2={946} y2={341} />
        <Node x={1017} y={341} w={132} h={48} className="bn-solid">
          LLM gateway
        </Node>
        <path className="bn-stroke bn-dash" d="M1017 304v12" />
        <T x={1017} y={296}>
          {'{ schema }'}
        </T>
        <Arrow x1={1088} y1={341} x2={1140} y2={341} />
        <T x={1150} y={336} anchor="start">
          structured
        </T>
        <T x={1150} y={358} anchor="start">
          output
        </T>
        {[962, 1017, 1072].map((x, i) => (
          <g key={x}>
            <line x1="1017" y1="366" x2={x} y2="396" />
            <Node x={x} y={410} w={44} h={26} r={13}>
              {'T' + (i + 1)}
            </Node>
          </g>
        ))}
        <T x={1017} y={452}>model routing</T>
        <T x={1017} y={476} size="label bn-dim">
          token cost per task
        </T>
      </g>
    </Frame>
  );
}

export function JavaScriptUniverseBeneath() {
  return (
    <Frame w={1440} h={900}>
      <g className="bn-ghost">
        <line x1="0" y1="68" x2="1440" y2="68" />
        <rect x="88" y="15" width="38" height="38" rx="9" />
        <rect x="88" y="330" width="495" height="185" rx="4" />
        <rect x="88" y="545" width="380" height="14" rx="7" />
        <rect x="88" y="622" width="205" height="46" rx="8" />
        <rect x="305" y="623" width="182" height="44" rx="8" />
        <rect x="741" y="228" width="610" height="537" rx="22" />
        <rect x="783" y="378" width="212" height="136" rx="12" />
        <rect x="1097" y="352" width="213" height="190" rx="12" />
        <rect x="782" y="556" width="528" height="38" rx="10" />
        <rect x="766" y="628" width="560" height="112" rx="14" />
      </g>
      <g className="bn-interface">
        <T x={338} y={364}>app shell</T>
        <Node x={338} y={400} w={176} h={40} className="bn-solid">
          Next.js 16
        </Node>
        <Node x={286} y={452} w={106} h={30} r={15}>
          TypeScript
        </Node>
        <Node x={398} y={452} w={106} h={30} r={15}>
          Tailwind
        </Node>
      </g>
      <g className="bn-interface">
        <T x={994} y={376}>stack and heap model</T>
        {[0, 1, 2].map((i) => (
          <rect key={i} className="bn-node" x={892 + i * 6} y={402 + i * 26} width="96" height="22" rx="4" />
        ))}
        <T x={944} y={505} size="label bn-dim">
          execution contexts
        </T>
        <Arrow x1={1002} y1={441} x2={1050} y2={441} />
        <circle className="bn-node" cx="1086" cy="441" r="30" />
        <T x={1086} y={447}>
          heap
        </T>
        <T x={1086} y={492} size="label bn-dim">
          closures
        </T>
      </g>
      <g className="bn-interface">
        <line x1="930" y1="584" x2="1180" y2="584" />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <line x1={950 + i * 68} y1="574" x2={950 + i * 68} y2="594" />
            <T x={950 + i * 68} y={616}>
              {'beat ' + (i + 1)}
            </T>
          </g>
        ))}
        <circle className="bn-fill" cx="1018" cy="584" r="7" />
        <T x={1192} y={590} anchor="start">
          ScrollTrigger
        </T>
      </g>
      <g className="bn-interface">
        {Array.from({ length: 7 }, (_, i) => (
          <rect key={i} className="bn-node" x={902 + i * 41} y="664" width="33" height="33" rx="6" />
        ))}
        <T x={1044} y={728}>micro-frontends</T>
      </g>
    </Frame>
  );
}

export function DsaUniverseBeneath() {
  return (
    <Frame w={1440} h={900}>
      <g className="bn-ghost">
        <line x1="0" y1="68" x2="1440" y2="68" />
        <rect x="88" y="235" width="487" height="185" rx="4" />
        <rect x="934" y="310" width="400" height="40" rx="6" />
        <rect x="934" y="377" width="193" height="46" rx="8" />
        <rect x="1139" y="378" width="179" height="44" rx="8" />
        <rect x="88" y="463" width="1263" height="297" rx="22" />
        {[
          [113, 505, 192, 213],
          [317, 512, 190, 208],
          [517, 518, 177, 210],
          [713, 525, 155, 208],
          [907, 533, 139, 203],
          [1097, 541, 125, 197],
        ].map(([x, y, w, h]) => (
          <rect key={x} x={x} y={y} width={w} height={h} rx="12" />
        ))}
      </g>
      <g className="bn-interface">
        <Node x={331} y={270} w={150} h={36} className="bn-solid">
          monorepo
        </Node>
        {[256, 331, 406].map((x) => (
          <g key={x}>
            <line x1="331" y1="288" x2={x} y2="318" />
            <Node x={x} y={334} w={62} h={30} r={6}>
              app
            </Node>
          </g>
        ))}
        <T x={331} y={386}>decoupled micro-frontends</T>
      </g>
      <g className="bn-interface">
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect className={'bn-node' + (i === 2 ? ' bn-solid' : '')} x={137 + i * 37} y="576" width="35" height="35" rx="3" />
            <T x={154 + i * 37} y={566} size="label bn-dim">
              {'0x' + (i * 4).toString(16).toUpperCase().padStart(2, '0')}
            </T>
          </g>
        ))}
        <T x={209} y={642}>contiguous</T>
        <T x={209} y={666} size="label bn-dim">
          base + i × size
        </T>
      </g>
      <g className="bn-interface">
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <circle className="bn-node" cx={364 + i * 50} cy="594" r="15" />
            {i < 2 && <Arrow x1={380 + i * 50} y1={594} x2={398 + i * 50} y2={594} head={7} />}
          </g>
        ))}
        <path className="bn-stroke" d="M464 610c0 34-100 34-100 0" />
        <polygon className="bn-fill" points="364,610 358,622 371,620" />
        <T x={413} y={666}>cycle detection</T>
      </g>
      <g className="bn-interface">
        <line x1="790" y1="596" x2="940" y2="596" />
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} className={'bn-node' + (i === 2 ? ' bn-solid' : '')} x={786 + i * 34} y="586" width="18" height="18" rx="9" transform={`rotate(45 ${795 + i * 34} 595)`} />
        ))}
        <T x={864} y={642}>animated step</T>
      </g>
    </Frame>
  );
}

export function ProposalEngineBeneath() {
  return (
    <Frame w={1168} h={880} note="Follows the four recorded steps. Not to scale.">
      <g className="bn-ghost">
        <path d="M130 170L640 32L966 250L470 404Z" />
        <path d="M130 286L520 196L964 376L560 520Z" />
        <path d="M130 388L520 300L958 480L568 628Z" />
        <path d="M122 520L520 430L944 628L440 832L122 690Z" />
      </g>
      <g className="bn-interface bn-step step-intake">
        <rect className="bn-node" x="490" y="140" width="118" height="150" rx="6" />
        {[0, 1, 2, 3, 4].map((i) => (
          <line key={i} x1="506" y1={166 + i * 22} x2={i % 2 ? 572 : 592} y2={166 + i * 22} />
        ))}
        <rect className="bn-node bn-solid" x="500" y="180" width="98" height="14" rx="3" />
        <rect className="bn-node bn-solid" x="500" y="224" width="98" height="14" rx="3" />
        <T x={549} y={122}>solicitation to requirements</T>
      </g>
      <g className="bn-intelligence bn-step step-retrieve">
        {Array.from({ length: 30 }, (_, i) => {
          const x = 378 + (i % 6) * 34 + ((i * 7) % 5) * 2;
          const y = 352 + Math.floor(i / 6) * 22;
          const hit = [8, 9, 14].includes(i);
          return <circle key={i} className={hit ? 'bn-fill' : 'bn-node'} cx={x} cy={y} r={hit ? 6 : 4} />;
        })}
        <circle className="bn-node bn-solid" cx="560" cy="330" r="10" />
        {[8, 9, 14].map((i) => (
          <line key={i} x1="560" y1="330" x2={378 + (i % 6) * 34 + ((i * 7) % 5) * 2} y2={352 + Math.floor(i / 6) * 22} />
        ))}
        <T x={600} y={326} anchor="start">
          query
        </T>
        <T x={467} y={478}>pgvector: nearest context</T>
      </g>
      <g className="bn-infrastructure bn-step step-queue">
        <T x={560} y={528} anchor="end">
          web request
        </T>
        <Arrow x1={580} y1={522} x2={680} y2={522} />
        <Arrow x1={680} y1={546} x2={580} y2={546} />
        <T x={572} y={552} anchor="end" size="label bn-dim">
          returns
        </T>
        {[0, 1, 2].map((i) => (
          <rect key={i} className={'bn-node' + (i === 0 ? ' bn-solid' : '')} x={700 + i * 46} y="512" width="38" height="44" rx="5" />
        ))}
        <T x={768} y={584}>durable job queue</T>
        <T x={768} y={608} size="label bn-dim">
          work continues after the request
        </T>
      </g>
      <g className="bn-infrastructure bn-step step-compile">
        <rect className="bn-node" x="648" y="612" width="104" height="132" rx="4" />
        {[0, 1, 2, 3].map((i) => (
          <line key={i} x1="664" y1={652 + i * 20} x2={i === 3 ? 704 : 736} y2={652 + i * 20} />
        ))}
        {[
          [648, 612],
          [752, 612],
          [648, 744],
          [752, 744],
        ].map(([x, y]) => (
          <g key={x + '-' + y} className="bn-mark">
            <circle cx={x} cy={y} r="9" />
            <line x1={x - 15} y1={y} x2={x + 15} y2={y} />
            <line x1={x} y1={y - 15} x2={x} y2={y + 15} />
          </g>
        ))}
        <T x={700} y={784}>WeasyPrint PDF</T>
        <T x={700} y={808} size="label bn-dim">
          same inputs, same pages
        </T>
      </g>
    </Frame>
  );
}
