/**
 * Maple Design System v1.0
 * Figma-ready Design Tokens & Component Specifications
 * 
 * 이 파일은 Figma 디자인 시스템과 1:1 대응하는 토큰 정의입니다.
 * Figma Variables → Code Variables 동기화용
 */

// ==================== COLOR TOKENS ====================

export const MAPLE_DESIGN_TOKENS = {
  // Brand Colors
  colors: {
    // Primary - Maple Pink
    primary: {
      50: "#FFF0F3",
      100: "#FFE0E8",
      200: "#FFC2D1",
      300: "#FF8FAB",
      400: "#FF6B8A",
      500: "#FF4D6D",
      600: "#E8365A",
      700: "#C91F45",
      800: "#A31836",
      900: "#7D1129",
    },
    
    // Secondary - Purple Lavender
    secondary: {
      50: "#F5F3FF",
      100: "#EDE9FE",
      200: "#DDD6FE",
      300: "#C4B5FD",
      400: "#A78BFA",
      500: "#8B5CF6",
      600: "#7C3AED",
      700: "#6D28D9",
      800: "#5B21B6",
      900: "#4C1D95",
    },
    
    // Accent - Sky Blue
    accent: {
      50: "#EFF6FF",
      100: "#DBEAFE",
      200: "#BFDBFE",
      300: "#93C5FD",
      400: "#60A5FA",
      500: "#3B82F6",
      600: "#2563EB",
      700: "#1D4ED8",
      800: "#1E40AF",
      900: "#1E3A8A",
    },
    
    // Success - Mint
    success: {
      50: "#ECFDF5",
      100: "#D1FAE5",
      200: "#A7F3D0",
      300: "#6EE7B7",
      400: "#34D399",
      500: "#10B981",
      600: "#059669",
      700: "#047857",
      800: "#065F46",
      900: "#064E3B",
    },
    
    // Warning - Amber
    warning: {
      50: "#FFFBEB",
      100: "#FEF3C7",
      200: "#FDE68A",
      300: "#FCD34D",
      400: "#FBBF24",
      500: "#F59E0B",
      600: "#D97706",
      700: "#B45309",
      800: "#92400E",
      900: "#78350F",
    },
    
    // Error - Coral Red
    error: {
      50: "#FEF2F2",
      100: "#FEE2E2",
      200: "#FECACA",
      300: "#FCA5A5",
      400: "#F87171",
      500: "#EF4444",
      600: "#DC2626",
      700: "#B91C1C",
      800: "#991B1B",
      900: "#7F1D1D",
    },
    
    // Neutral - Gray
    neutral: {
      0: "#FFFFFF",
      50: "#FAFAFA",
      100: "#F5F5F5",
      200: "#E5E5E5",
      300: "#D4D4D4",
      400: "#A3A3A3",
      500: "#737373",
      600: "#525252",
      700: "#404040",
      800: "#262626",
      900: "#171717",
      950: "#0A0A0A",
    },
  },
  
  // ==================== GRADIENTS ====================
  gradients: {
    // Brand Gradients
    maplePink: "linear-gradient(135deg, #FF8FAB 0%, #FF6B8A 100%)",
    maplePurple: "linear-gradient(135deg, #A78BFA 0%, #8B5CF6 100%)",
    mapleBlue: "linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)",
    mapleMint: "linear-gradient(135deg, #6EE7B7 0%, #34D399 100%)",
    
    // Mixed Gradients
    pinkPurple: "linear-gradient(135deg, #FF8FAB 0%, #A78BFA 100%)",
    purpleBlue: "linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)",
    mintBlue: "linear-gradient(135deg, #6EE7B7 0%, #60A5FA 100%)",
    sunsetGlow: "linear-gradient(135deg, #FF6B8A 0%, #FDE047 100%)",
    
    // Background Gradients
    softPink: "linear-gradient(180deg, #FFF0F3 0%, #FFFFFF 100%)",
    softPurple: "linear-gradient(180deg, #F5F3FF 0%, #FFFFFF 100%)",
    softBlue: "linear-gradient(180deg, #EFF6FF 0%, #FFFFFF 100%)",
    
    // Card Gradients
    glassLight: "linear-gradient(135deg, rgba(255,255,255,0.9) 0%, rgba(255,255,255,0.7) 100%)",
    glassDark: "linear-gradient(135deg, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.6) 100%)",
  },
  
  // ==================== TYPOGRAPHY ====================
  typography: {
    fontFamily: {
      sans: "'Pretendard', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
      mono: "'JetBrains Mono', 'Fira Code', monospace",
    },
    
    fontSize: {
      xs: "0.75rem",      // 12px
      sm: "0.875rem",     // 14px
      base: "1rem",       // 16px
      lg: "1.125rem",     // 18px
      xl: "1.25rem",      // 20px
      "2xl": "1.5rem",    // 24px
      "3xl": "1.875rem",  // 30px
      "4xl": "2.25rem",   // 36px
      "5xl": "3rem",      // 48px
      "6xl": "3.75rem",   // 60px
    },
    
    fontWeight: {
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      extrabold: 800,
    },
    
    lineHeight: {
      none: 1,
      tight: 1.25,
      snug: 1.375,
      normal: 1.5,
      relaxed: 1.625,
      loose: 2,
    },
    
    letterSpacing: {
      tighter: "-0.05em",
      tight: "-0.025em",
      normal: "0",
      wide: "0.025em",
      wider: "0.05em",
    },
  },
  
  // ==================== SPACING ====================
  spacing: {
    0: "0",
    0.5: "0.125rem",   // 2px
    1: "0.25rem",      // 4px
    1.5: "0.375rem",   // 6px
    2: "0.5rem",       // 8px
    2.5: "0.625rem",   // 10px
    3: "0.75rem",      // 12px
    3.5: "0.875rem",   // 14px
    4: "1rem",         // 16px
    5: "1.25rem",      // 20px
    6: "1.5rem",       // 24px
    7: "1.75rem",      // 28px
    8: "2rem",         // 32px
    9: "2.25rem",      // 36px
    10: "2.5rem",      // 40px
    12: "3rem",        // 48px
    14: "3.5rem",      // 56px
    16: "4rem",        // 64px
    20: "5rem",        // 80px
    24: "6rem",        // 96px
  },
  
  // ==================== BORDER RADIUS ====================
  borderRadius: {
    none: "0",
    sm: "0.25rem",     // 4px
    DEFAULT: "0.375rem", // 6px
    md: "0.5rem",      // 8px
    lg: "0.75rem",     // 12px
    xl: "1rem",        // 16px
    "2xl": "1.25rem",  // 20px
    "3xl": "1.5rem",   // 24px
    full: "9999px",
  },
  
  // ==================== SHADOWS ====================
  shadows: {
    none: "none",
    sm: "0 1px 2px 0 rgba(0, 0, 0, 0.05)",
    DEFAULT: "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px -1px rgba(0, 0, 0, 0.1)",
    md: "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -2px rgba(0, 0, 0, 0.1)",
    lg: "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)",
    xl: "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)",
    "2xl": "0 25px 50px -12px rgba(0, 0, 0, 0.25)",
    inner: "inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)",
    
    // Colored Shadows
    pink: "0 10px 40px -10px rgba(255, 143, 171, 0.5)",
    purple: "0 10px 40px -10px rgba(167, 139, 250, 0.5)",
    blue: "0 10px 40px -10px rgba(96, 165, 250, 0.5)",
  },
  
  // ==================== ANIMATIONS ====================
  animation: {
    duration: {
      fast: "150ms",
      normal: "200ms",
      slow: "300ms",
      slower: "500ms",
    },
    
    easing: {
      linear: "linear",
      easeIn: "cubic-bezier(0.4, 0, 1, 1)",
      easeOut: "cubic-bezier(0, 0, 0.2, 1)",
      easeInOut: "cubic-bezier(0.4, 0, 0.2, 1)",
      spring: "cubic-bezier(0.34, 1.56, 0.64, 1)",
    },
  },
  
  // ==================== Z-INDEX ====================
  zIndex: {
    dropdown: 1000,
    sticky: 1100,
    fixed: 1200,
    modalBackdrop: 1300,
    modal: 1400,
    popover: 1500,
    tooltip: 1600,
    toast: 1700,
  },
  
  // ==================== BREAKPOINTS ====================
  breakpoints: {
    xs: "320px",
    sm: "640px",
    md: "768px",
    lg: "1024px",
    xl: "1280px",
    "2xl": "1536px",
  },
};

// ==================== COMPONENT SPECS ====================

export const COMPONENT_SPECS = {
  // Button Variants
  button: {
    sizes: {
      xs: { height: 28, padding: "6px 10px", fontSize: 12, iconSize: 14 },
      sm: { height: 32, padding: "8px 12px", fontSize: 13, iconSize: 16 },
      md: { height: 40, padding: "10px 16px", fontSize: 14, iconSize: 18 },
      lg: { height: 48, padding: "12px 20px", fontSize: 16, iconSize: 20 },
      xl: { height: 56, padding: "14px 24px", fontSize: 18, iconSize: 24 },
    },
    variants: ["solid", "outline", "ghost", "link"],
    states: ["default", "hover", "active", "disabled", "loading"],
  },
  
  // Input Variants
  input: {
    sizes: {
      sm: { height: 32, padding: "8px 12px", fontSize: 13 },
      md: { height: 40, padding: "10px 14px", fontSize: 14 },
      lg: { height: 48, padding: "12px 16px", fontSize: 16 },
    },
    variants: ["default", "filled", "outlined"],
    states: ["default", "focus", "error", "disabled"],
  },
  
  // Card Variants
  card: {
    padding: {
      sm: 12,
      md: 16,
      lg: 24,
    },
    borderRadius: {
      sm: 8,
      md: 12,
      lg: 16,
      xl: 24,
    },
  },
  
  // Avatar Sizes
  avatar: {
    sizes: {
      xs: 24,
      sm: 32,
      md: 40,
      lg: 48,
      xl: 64,
      "2xl": 96,
    },
  },
  
  // Badge Sizes
  badge: {
    sizes: {
      sm: { height: 18, padding: "0 6px", fontSize: 10 },
      md: { height: 22, padding: "0 8px", fontSize: 12 },
      lg: { height: 26, padding: "0 10px", fontSize: 14 },
    },
  },
};

// ==================== EVENT TYPE STYLES ====================

export const EVENT_TYPE_STYLES = {
  COMEBACK: {
    gradient: "linear-gradient(135deg, #FF8FAB 0%, #A78BFA 100%)",
    bgColor: "#FFF0F3",
    textColor: "#FF4D6D",
    icon: "💿",
    label: "컴백",
  },
  BIRTHDAY: {
    gradient: "linear-gradient(135deg, #FF6B8A 0%, #FDE047 100%)",
    bgColor: "#FEF3C7",
    textColor: "#D97706",
    icon: "🎂",
    label: "생일",
  },
  CONCERT: {
    gradient: "linear-gradient(135deg, #A78BFA 0%, #60A5FA 100%)",
    bgColor: "#F5F3FF",
    textColor: "#7C3AED",
    icon: "🎵",
    label: "콘서트",
  },
  FANSIGN: {
    gradient: "linear-gradient(135deg, #6EE7B7 0%, #60A5FA 100%)",
    bgColor: "#ECFDF5",
    textColor: "#059669",
    icon: "✍️",
    label: "팬싸",
  },
  MUSIC_SHOW: {
    gradient: "linear-gradient(135deg, #60A5FA 0%, #3B82F6 100%)",
    bgColor: "#EFF6FF",
    textColor: "#2563EB",
    icon: "🎤",
    label: "음방",
  },
  BROADCAST: {
    gradient: "linear-gradient(135deg, #FCD34D 0%, #F59E0B 100%)",
    bgColor: "#FFFBEB",
    textColor: "#B45309",
    icon: "📺",
    label: "방송",
  },
  NORMAL: {
    gradient: "linear-gradient(135deg, #A3A3A3 0%, #737373 100%)",
    bgColor: "#F5F5F5",
    textColor: "#525252",
    icon: "📌",
    label: "일반",
  },
};

// ==================== FIGMA EXPORT CONFIG ====================

export const FIGMA_CONFIG = {
  // Figma File Structure
  pages: [
    "🎨 Design Tokens",
    "📐 Components",
    "📱 Mobile Screens",
    "💻 Web Screens", 
    "🌙 Dark Mode",
    "📝 Documentation",
  ],
  
  // Component Library Structure
  componentCategories: [
    "Buttons",
    "Inputs",
    "Cards",
    "Navigation",
    "Modals",
    "Calendar",
    "AI Components",
    "Icons",
    "Illustrations",
  ],
  
  // Auto Layout Settings
  autoLayout: {
    padding: { h: 16, v: 12 },
    gap: 8,
    alignment: "center",
  },
};

export default MAPLE_DESIGN_TOKENS;
