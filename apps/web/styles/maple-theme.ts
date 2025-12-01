// ==============================================
// 🍁 Maple Design System v1.0
// 아이돌 팬덤 감성 + Minimal Premium 테마
// ==============================================

// 브랜드 컬러 팔레트
export const MAPLE_COLORS = {
  // Primary Brand Colors
  pink: "#FF8FAB",
  purple: "#A78BFA", 
  blue: "#60A5FA",
  mint: "#6EE7B7",
  yellow: "#FDE047",
  red: "#F87171",
  
  // Accent
  coral: "#FF6B8A",
  lavender: "#C4B5FD",
  sky: "#7DD3FC",
  peach: "#FBBF77",
  rose: "#FDA4AF",
  
  // Neutral (Warm Gray)
  gray: {
    50: "#FAFAF9",
    100: "#F5F5F4",
    200: "#E7E5E4",
    300: "#D6D3D1",
    400: "#A8A29E",
    500: "#78716C",
    600: "#57534E",
    700: "#44403C",
    800: "#292524",
    900: "#1C1917",
  },
  
  // Background
  background: {
    primary: "#FFFFFF",
    secondary: "#F8F8FC", // 라벤더 톤 그레이
    tertiary: "#FFF5F7", // 핑크 톤
    dark: "#1A1A2E",
  },
} as const;

// 캘린더 색상 배열 (일정/캘린더에 매핑)
export const CALENDAR_PALETTE = [
  { name: "pink", hex: "#FF8FAB", rgb: "255, 143, 171" },
  { name: "purple", hex: "#A78BFA", rgb: "167, 139, 250" },
  { name: "blue", hex: "#60A5FA", rgb: "96, 165, 250" },
  { name: "mint", hex: "#6EE7B7", rgb: "110, 231, 183" },
  { name: "yellow", hex: "#FDE047", rgb: "253, 224, 71" },
  { name: "red", hex: "#F87171", rgb: "248, 113, 113" },
  { name: "coral", hex: "#FF6B8A", rgb: "255, 107, 138" },
  { name: "lavender", hex: "#C4B5FD", rgb: "196, 181, 253" },
  { name: "sky", hex: "#7DD3FC", rgb: "125, 211, 252" },
  { name: "peach", hex: "#FBBF77", rgb: "251, 191, 119" },
] as const;

// 이벤트 타입별 스타일
export const EVENT_TYPES = {
  NORMAL: {
    className: "event-normal",
    style: "default",
  },
  DDAY: {
    className: "maple-gradient",
    style: "gradient",
    gradient: "linear-gradient(135deg, #FF8FAB, #A78BFA)",
  },
  COMEBACK: {
    className: "event-comeback", 
    style: "highlight",
    gradient: "linear-gradient(135deg, #A78BFA, #60A5FA)",
  },
  BIRTHDAY: {
    className: "event-birthday",
    style: "pastel",
    background: "#FFF0F5",
    border: "#FF8FAB",
  },
  CONCERT: {
    className: "event-concert",
    style: "bold",
    gradient: "linear-gradient(135deg, #FF6B8A, #F87171)",
  },
  FANSIGN: {
    className: "event-fansign",
    style: "special",
    gradient: "linear-gradient(135deg, #6EE7B7, #60A5FA)",
  },
} as const;

export type EventType = keyof typeof EVENT_TYPES;

// 캘린더 색상 해시 함수 (이름 기반 일관된 색상)
export function getCalendarColor(seed: string): typeof CALENDAR_PALETTE[number] {
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = seed.charCodeAt(i) + ((hash << 5) - hash);
  }
  return CALENDAR_PALETTE[Math.abs(hash) % CALENDAR_PALETTE.length];
}

// 색상 유틸리티
export function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

// 이벤트 타입에 따른 클래스명 반환
export function getEventClassName(type?: string): string[] {
  if (!type) return [EVENT_TYPES.NORMAL.className];
  
  const eventType = EVENT_TYPES[type as EventType];
  return eventType ? [eventType.className] : [EVENT_TYPES.NORMAL.className];
}

// 그라데이션 프리셋
export const GRADIENTS = {
  maplePink: "linear-gradient(135deg, #FF8FAB, #FDA4AF)",
  maplePurple: "linear-gradient(135deg, #A78BFA, #C4B5FD)",
  mapleBlue: "linear-gradient(135deg, #60A5FA, #7DD3FC)",
  mapleMint: "linear-gradient(135deg, #6EE7B7, #A7F3D0)",
  mapleWarm: "linear-gradient(135deg, #FF8FAB, #FBBF77)",
  mapleCool: "linear-gradient(135deg, #A78BFA, #60A5FA)",
  mapleSunset: "linear-gradient(135deg, #FF6B8A, #FDE047)",
  mapleAurora: "linear-gradient(135deg, #6EE7B7, #A78BFA, #FF8FAB)",
} as const;

// 그림자 프리셋
export const SHADOWS = {
  sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
  md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
  lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
  xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)",
  glow: "0 0 20px rgba(255, 143, 171, 0.3)",
  glowPurple: "0 0 20px rgba(167, 139, 250, 0.3)",
  soft: "0 2px 15px rgba(0, 0, 0, 0.08)",
  float: "0 8px 30px rgba(0, 0, 0, 0.12)",
} as const;

// 애니메이션 프리셋
export const ANIMATIONS = {
  fadeIn: "fadeIn 0.2s ease-out",
  slideUp: "slideUp 0.3s ease-out",
  slideDown: "slideDown 0.3s ease-out",
  scaleIn: "scaleIn 0.2s ease-out",
  pulse: "pulse 2s infinite",
  shimmer: "shimmer 2s infinite",
} as const;

// 반응형 브레이크포인트
export const BREAKPOINTS = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1536px",
} as const;

// 폰트 설정
export const TYPOGRAPHY = {
  fontFamily: {
    sans: '"Pretendard Variable", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
    display: '"Outfit", "Pretendard Variable", sans-serif',
  },
  fontSize: {
    xs: "0.75rem",
    sm: "0.875rem",
    base: "1rem",
    lg: "1.125rem",
    xl: "1.25rem",
    "2xl": "1.5rem",
    "3xl": "1.875rem",
    "4xl": "2.25rem",
  },
  fontWeight: {
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
  },
  lineHeight: {
    tight: "1.25",
    normal: "1.5",
    relaxed: "1.75",
  },
} as const;

// Z-Index 레이어
export const Z_INDEX = {
  dropdown: 1000,
  sticky: 1100,
  fixed: 1200,
  modalBackdrop: 1300,
  modal: 1400,
  popover: 1500,
  tooltip: 1600,
} as const;

// 테마 객체 (전체 export)
export const mapleTheme = {
  colors: MAPLE_COLORS,
  calendar: CALENDAR_PALETTE,
  eventTypes: EVENT_TYPES,
  gradients: GRADIENTS,
  shadows: SHADOWS,
  animations: ANIMATIONS,
  breakpoints: BREAKPOINTS,
  typography: TYPOGRAPHY,
  zIndex: Z_INDEX,
} as const;

export default mapleTheme;
