// Design System - Pure Black Monochromatic
export const colors = {
  background: '#000000',
  primary: '#FFFFFF',
  secondary: '#666666',
  completed: '#444444',
  heatmap: {
    level0: '#1a1a1a',
    level1: '#3d3d3d',
    level2: '#666666',
    level3: '#999999',
    level4: '#FFFFFF',
  },
  progressRing: {
    outer: '#FFFFFF',
    inner: '#CCCCCC',
    track: '#1a1a1a',
  },
};

// Typography - SF Pro Font Family
export const fonts = {
  regular: 'SF-Pro-Text-Regular',
  semibold: 'SF-Pro-Text-Semibold',
  bold: 'SF-Pro-Text-Bold',
  displayBold: 'SF-Pro-Display-Bold',
};

// Font Sizes
export const fontSizes = {
  header: 34,
  subheader: 28,
  category: 20,
  todo: 17,
  stats: 18,
  small: 14,
};

// Spacing
export const spacing = {
  screenPadding: 24,
  listItemVertical: 20,
  todoItemVertical: 18,
  bottomNavHeight: 80,
  safeAreaBottom: 20,
};

// Animation Configuration - Lightweight
export const animations = {
  staggerDelay: 30,
  categoryStaggerDelay: 40,
  completionDuration: 250,
};

export default { colors, fonts, fontSizes, spacing, animations };
