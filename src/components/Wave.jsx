const WAVE_PATH = 'M0,62 C80,22 160,10 250,32 C340,54 380,92 470,86 C560,80 600,26 690,20 C780,14 820,64 910,84 C1000,104 1040,80 1130,52 C1220,24 1320,16 1440,48 L1440,110 L0,110 Z';

export default function Wave({ from = 'transparent', to, flip = false, className = '' }) {
  return (
    <div className={`wave${flip ? ' is-flip' : ''}${className ? ` ${className}` : ''}`} style={{ background: from }} aria-hidden="true">
      <svg viewBox="0 0 1440 110" preserveAspectRatio="none" focusable="false">
        <path d={WAVE_PATH} fill={to} opacity=".45" transform="translate(0 -20)" />
        <path d={WAVE_PATH} fill={to} />
      </svg>
    </div>
  );
}
