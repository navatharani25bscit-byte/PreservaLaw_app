const PATHS = {
  search: <><circle cx="11" cy="11" r="7" /><path d="M20 20l-3.5-3.5" /></>,
  bookmark: <path d="M19 21l-7-4-7 4V5a2 2 0 012-2h10a2 2 0 012 2z" />,
  'check-circle': <><circle cx="12" cy="12" r="9" /><path d="M8.5 12.5l2.5 2.5 4.5-5" /></>,
  close: <><path d="M18 6L6 18M6 6l12 12" /></>,
  print: <><path d="M6 9V3h12v6M6 18H4a2 2 0 01-2-2v-5a2 2 0 012-2h16a2 2 0 012 2v5a2 2 0 01-2 2h-2" /><path d="M6 14h12v7H6z" /></>,
  copy: <><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1" /></>,
  'arrow-right': <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  shield: <path d="M12 2l7 3v5c0 5.25-3.5 8.5-7 10-3.5-1.5-7-4.75-7-10V5z" />,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  trash: <><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14" /></>,
  check: <path d="M5 13l4 4 10-10" />,
}

export default function Icon({ name, size = 18, strokeWidth = 1.9, fill = 'none', className = '', style }) {
  const content = PATHS[name] || PATHS.shield
  return (
    <svg
      className={className}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={fill}
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {content}
    </svg>
  )
}
