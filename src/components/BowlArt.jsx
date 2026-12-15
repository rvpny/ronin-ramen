export default function BowlArt({ className = '' }) {
  return (
    <svg
      viewBox="0 0 360 300"
      className={className}
      role="img"
      aria-label="Ilustrasi mangkuk ramen dengan uap"
      fill="none"
    >
      {/* steam */}
      <g className="steam" stroke="#C8401F" strokeWidth="3" strokeLinecap="round">
        <path d="M128 112c-10-14 10-20 0-36" />
        <path d="M180 104c-10-14 10-20 0-36" />
        <path d="M232 112c-10-14 10-20 0-36" />
      </g>

      {/* chopsticks */}
      <g stroke="#17120D" strokeWidth="5" strokeLinecap="round">
        <path d="M96 34 246 128" />
        <path d="M118 24 262 122" />
      </g>

      {/* bowl body */}
      <path
        d="M52 148h256c0 72-52 116-128 116S52 220 52 148Z"
        fill="#17120D"
      />
      <path
        d="M52 148h256c0 16-3 30-8 43H60c-5-13-8-27-8-43Z"
        fill="#C8401F"
      />
      {/* rim */}
      <ellipse cx="180" cy="148" rx="128" ry="26" fill="#F6F1E7" stroke="#17120D" strokeWidth="6" />

      {/* broth */}
      <ellipse cx="180" cy="148" rx="112" ry="19" fill="#E4762E" />

      {/* noodles */}
      <g stroke="#F6F1E7" strokeWidth="6" strokeLinecap="round">
        <path d="M120 148c14-9 28 9 42 0s28 9 42 0 28 9 42 0" />
        <path d="M128 156c14-9 28 9 42 0s28 9 42 0 28 9 36 0" />
      </g>

      {/* egg */}
      <g>
        <ellipse cx="222" cy="140" rx="26" ry="17" fill="#F6F1E7" />
        <ellipse cx="222" cy="140" rx="11" ry="8" fill="#E4762E" />
      </g>

      {/* nori */}
      <path d="M132 120l30 6-8 32-30-8Z" fill="#2A211A" />

      {/* chashu */}
      <ellipse cx="168" cy="136" rx="22" ry="12" fill="#C8401F" />
      <ellipse cx="168" cy="136" rx="10" ry="5" fill="#F6F1E7" />

      {/* scallion dots */}
      <g fill="#5C6B3C">
        <circle cx="200" cy="156" r="3" />
        <circle cx="148" cy="160" r="3" />
        <circle cx="180" cy="164" r="2.6" />
        <circle cx="214" cy="160" r="2.4" />
      </g>

      {/* base shadow */}
      <ellipse cx="180" cy="268" rx="104" ry="12" fill="#17120D" opacity=".08" />
    </svg>
  )
}
