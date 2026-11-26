// tiny inline svg icons for each supported appliance
// the icons are monochrome and inherit the surrounding text color so pill states just work

export function ApplianceIcon({ id }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  }
  switch (id) {
    case 'dishwasher':
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="1" />
          <path d="M4 8h16" />
          <path d="M8 12h.01M12 12h.01M16 12h.01M8 16h.01M12 16h.01M16 16h.01" />
        </svg>
      )
    case 'dryer':
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="1" />
          <circle cx="12" cy="13" r="5" />
          <path d="M8 6h.01M11 6h.01" />
        </svg>
      )
    case 'ev':
      return (
        <svg {...common}>
          <path d="M3 17h14v-5l-2-5H5l-2 5v5z" />
          <circle cx="7" cy="17" r="1.5" />
          <circle cx="15" cy="17" r="1.5" />
          <path d="M18 10l2 2-3 1 1 3" />
        </svg>
      )
    case 'washer':
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="1" />
          <circle cx="12" cy="14" r="5" />
          <circle cx="12" cy="14" r="2" />
          <path d="M7 6h.01M10 6h.01" />
        </svg>
      )
    case 'water_heater':
      return (
        <svg {...common}>
          <rect x="6" y="2" width="12" height="20" rx="2" />
          <path d="M9 9c1 1.2 2 1.2 3 0s2 1.2 3 0" />
          <path d="M9 13c1 1.2 2 1.2 3 0s2 1.2 3 0" />
          <path d="M9 17c1 1.2 2 1.2 3 0s2 1.2 3 0" />
        </svg>
      )
    case 'heat_pump':
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <circle cx="12" cy="12" r="4" />
          <path d="M12 8v4l2.5 2.5" />
        </svg>
      )
    case 'oven':
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="16" rx="1" />
          <path d="M3 9h18" />
          <circle cx="7" cy="6.5" r="0.5" fill="currentColor" />
          <circle cx="10" cy="6.5" r="0.5" fill="currentColor" />
          <rect x="7" y="12" width="10" height="6" rx="0.5" />
        </svg>
      )
    case 'space_heater':
      return (
        <svg {...common}>
          <path d="M12 2c2 3 4 5 4 8a4 4 0 01-8 0c0-3 2-5 4-8z" />
          <path d="M10 14c0 2 1 3 2 4 1-1 2-2 2-4" />
        </svg>
      )
    default:
      return null
  }
}
