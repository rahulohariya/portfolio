type P = { size?: number };

const common = { fill: "none", viewBox: "0 0 24 24" } as const;

export const HomeIcon = ({ size = 19 }: P) => (
  <svg width={size} height={size} {...common}>
    <path d="M4 11.5L12 4L20 11.5" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M6 10V20H18V10" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ProjectsIcon = ({ size = 19 }: P) => (
  <svg width={size} height={size} {...common}>
    <rect x="3" y="7" width="18" height="13" rx="2" stroke="#111" strokeWidth="2" />
    <path d="M8 7V5C8 3.9 8.9 3 10 3H14C15.1 3 16 3.9 16 5V7" stroke="#111" strokeWidth="2" />
  </svg>
);

export const BlogIcon = ({ size = 19 }: P) => (
  <svg width={size} height={size} {...common}>
    <rect x="5" y="3" width="14" height="18" rx="2" stroke="#111" strokeWidth="2" />
    <path d="M9 8H15M9 12H15M9 16H12" stroke="#111" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const AboutIcon = ({ size = 19 }: P) => (
  <svg width={size} height={size} {...common}>
    <circle cx="12" cy="8" r="3.5" stroke="#111" strokeWidth="2" />
    <path d="M5 20C5 16.5 8 14 12 14C16 14 19 16.5 19 20" stroke="#111" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const MailIcon = ({ size = 19 }: P) => (
  <svg width={size} height={size} {...common}>
    <rect x="3" y="5" width="18" height="14" rx="2" stroke="#111" strokeWidth="2" />
    <path d="M3 7L12 13L21 7" stroke="#111" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ServicesIcon = ({ size = 19 }: P) => (
  <svg width={size} height={size} {...common}>
    <rect x="4" y="4" width="7" height="7" rx="1.5" stroke="#111" strokeWidth="2" />
    <rect x="13" y="4" width="7" height="7" rx="1.5" stroke="#111" strokeWidth="2" />
    <rect x="4" y="13" width="7" height="7" rx="1.5" stroke="#111" strokeWidth="2" />
    <rect x="13" y="13" width="7" height="7" rx="1.5" stroke="#111" strokeWidth="2" />
  </svg>
);
