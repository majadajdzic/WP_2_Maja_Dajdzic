export interface ThemePalette {
  color: string;
  soft: string;
  background: string;
  surface: string;
  surfaceSoft: string;
  border: string;
  accent: string;
}

const palettes: Record<string, ThemePalette> = {
  pink: {
    color: '#f5a9d0',
    soft: 'rgba(245, 169, 208, 0.22)',
    background: '#fff3f8',
    surface: '#ffffff',
    surfaceSoft: 'rgba(255, 255, 255, 0.88)',
    border: 'rgba(245, 169, 208, 0.22)',
    accent: '#d18fc2'
  },
  lightblue: {
    color: '#8fccff',
    soft: 'rgba(141, 203, 255, 0.24)',
    background: '#eff8ff',
    surface: '#ffffff',
    surfaceSoft: 'rgba(255, 255, 255, 0.9)',
    border: 'rgba(141, 203, 255, 0.2)',
    accent: '#5c9fe6'
  },
  lightgreen: {
    color: '#91e2b1',
    soft: 'rgba(145, 226, 177, 0.24)',
    background: '#f2fff6',
    surface: '#ffffff',
    surfaceSoft: 'rgba(255, 255, 255, 0.9)',
    border: 'rgba(145, 226, 177, 0.2)',
    accent: '#52bb88'
  },
  red: {
    color: '#fd9ea7',
    soft: 'rgba(253, 158, 167, 0.24)',
    background: '#fff2f3',
    surface: '#ffffff',
    surfaceSoft: 'rgba(255, 255, 255, 0.9)',
    border: 'rgba(253, 158, 167, 0.22)',
    accent: '#e06473'
  },
  lavender: {
    color: '#c8b4ff',
    soft: 'rgba(200, 180, 255, 0.24)',
    background: '#f4f0ff',
    surface: '#ffffff',
    surfaceSoft: 'rgba(255, 255, 255, 0.9)',
    border: 'rgba(200, 180, 255, 0.22)',
    accent: '#9b84f0'
  }
};

export function setTheme(theme: string) {
  const palette = palettes[theme] || palettes['pink'];
  const root = document.documentElement.style;

  root.setProperty('--theme-color', palette.color);
  root.setProperty('--theme-soft', palette.soft);
  root.setProperty('--theme-bg', palette.background);
  root.setProperty('--theme-surface', palette.surface);
  root.setProperty('--theme-surface-soft', palette.surfaceSoft);
  root.setProperty('--theme-border', palette.border);
  root.setProperty('--theme-accent', palette.accent);
  root.setProperty('--theme-gradient', `linear-gradient(135deg, ${palette.color}, ${palette.soft})`);
}

export const themes = Object.keys(palettes);
