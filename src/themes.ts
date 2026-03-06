// ============================================
// AGENT DESIGNER - THÈMES ANIMÉS SUDOKU
// ============================================

export type ThemeType = 'fire' | 'ice' | 'summer' | 'spring' | 'pokemon' | 'dinosaur' | 'neon' | 'magic';

export interface Theme {
  id: ThemeType;
  name: string;
  emoji: string;
  description: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    backgroundGradient: string;
    cellFixed: string;
    cellSelected: string;
    cellRelated: string;
    text: string;
    textDark: string;
    border: string;
    success: string;
    error: string;
  };
  animations: {
    completeNumber: string; // Animation quand un chiffre est complet (9/9)
    victory: string;
    cellAppear: string;
    background: string;
  };
  sounds: {
    click: string;
    complete: string;
    victory: string;
    error: string;
    hint: string;
  };
  particles: {
    type: 'fire' | 'snow' | 'petals' | 'bubbles' | 'pokeballs' | 'bones' | 'neon' | 'stars';
    density: number;
  };
}

export const THEMES: Record<ThemeType, Theme> = {
  fire: {
    id: 'fire',
    name: 'Feu',
    emoji: '🔥',
    description: 'Brûlez la grille avec la puissance du feu!',
    colors: {
      primary: '#ef4444',
      secondary: '#f97316',
      accent: '#fbbf24',
      background: '#1a0505',
      backgroundGradient: 'from-red-950 via-orange-950 to-yellow-950',
      cellFixed: 'bg-gradient-to-br from-red-800 to-orange-800',
      cellSelected: 'bg-gradient-to-br from-orange-500 to-red-500',
      cellRelated: 'bg-red-900/40',
      text: 'text-orange-100',
      textDark: 'text-red-950',
      border: 'border-orange-700',
      success: 'from-green-500 to-emerald-600',
      error: 'text-red-400 bg-red-950/60',
    },
    animations: {
      completeNumber: 'flame-burst',
      victory: 'inferno-explosion',
      cellAppear: 'fade-in-fire',
      background: 'flames-bg',
    },
    sounds: {
      click: 'fire-crackle',
      complete: 'flame-whoosh',
      victory: 'inferno-roar',
      error: 'sizzle',
      hint: 'sparkle',
    },
    particles: { type: 'fire', density: 30 },
  },

  ice: {
    id: 'ice',
    name: 'Glace',
    emoji: '❄️',
    description: 'Gelez les nombres avec la froideur glaciale!',
    colors: {
      primary: '#06b6d4',
      secondary: '#3b82f6',
      accent: '#a5f3fc',
      background: '#0c1a2b',
      backgroundGradient: 'from-cyan-950 via-blue-950 to-indigo-950',
      cellFixed: 'bg-gradient-to-br from-cyan-800 to-blue-800',
      cellSelected: 'bg-gradient-to-br from-cyan-400 to-blue-500',
      cellRelated: 'bg-cyan-900/40',
      text: 'text-cyan-100',
      textDark: 'text-cyan-950',
      border: 'border-cyan-600',
      success: 'from-cyan-400 to-blue-500',
      error: 'text-red-300 bg-red-950/40',
    },
    animations: {
      completeNumber: 'ice-shatter',
      victory: 'blizzard-surge',
      cellAppear: 'freeze-in',
      background: 'snowfall-bg',
    },
    sounds: {
      click: 'ice-clink',
      complete: 'shatter-crystal',
      victory: 'avalanche',
      error: 'crack-ice',
      hint: 'wind-chime',
    },
    particles: { type: 'snow', density: 40 },
  },

  summer: {
    id: 'summer',
    name: 'Été',
    emoji: '☀️',
    description: 'Profitez du soleil et de la chaleur estivale!',
    colors: {
      primary: '#f59e0b',
      secondary: '#eab308',
      accent: '#fde047',
      background: '#fef3c7',
      backgroundGradient: 'from-yellow-200 via-orange-200 to-amber-200',
      cellFixed: 'bg-gradient-to-br from-yellow-500 to-orange-500',
      cellSelected: 'bg-gradient-to-br from-amber-400 to-yellow-500',
      cellRelated: 'bg-yellow-300/50',
      text: 'text-amber-900',
      textDark: 'text-amber-950',
      border: 'border-amber-400',
      success: 'from-green-400 to-emerald-500',
      error: 'text-red-500 bg-red-100',
    },
    animations: {
      completeNumber: 'sunburst',
      victory: 'sunshine-explosion',
      cellAppear: 'fade-in-sunny',
      background: 'sun-rays-bg',
    },
    sounds: {
      click: 'wave-lap',
      complete: 'seagull',
      victory: 'beach-cheer',
      error: 'splash',
      hint: 'breeze',
    },
    particles: { type: 'bubbles', density: 25 },
  },

  spring: {
    id: 'spring',
    name: 'Printemps',
    emoji: '🌸',
    description: 'Faites fleurir les nombres avec le printemps!',
    colors: {
      primary: '#ec4899',
      secondary: '#f472b6',
      accent: '#fbcfe8',
      background: '#fdf2f8',
      backgroundGradient: 'from-pink-200 via-rose-200 to-purple-200',
      cellFixed: 'bg-gradient-to-br from-pink-500 to-rose-500',
      cellSelected: 'bg-gradient-to-br from-pink-400 to-purple-400',
      cellRelated: 'bg-pink-200/60',
      text: 'text-pink-900',
      textDark: 'text-pink-950',
      border: 'border-pink-300',
      success: 'from-green-400 to-emerald-500',
      error: 'text-red-500 bg-red-100',
    },
    animations: {
      completeNumber: 'petal-bloom',
      victory: 'flower-explosion',
      cellAppear: 'bloom-in',
      background: 'petals-falling-bg',
    },
    sounds: {
      click: 'bird-chirp',
      complete: 'bloom-pop',
      victory: 'birds-singing',
      error: 'leaf-rustle',
      hint: 'butterfly',
    },
    particles: { type: 'petals', density: 35 },
  },

  pokemon: {
    id: 'pokemon',
    name: 'Pokemon',
    emoji: '⚡',
    description: 'Attrapez-les tous! Style Pokémon classique!',
    colors: {
      primary: '#ef4444',
      secondary: '#3b82f6',
      accent: '#fbbf24',
      background: '#fef2f2',
      backgroundGradient: 'from-red-200 via-yellow-200 to-blue-200',
      cellFixed: 'bg-gradient-to-br from-red-500 to-red-600',
      cellSelected: 'bg-gradient-to-br from-yellow-400 to-yellow-500',
      cellRelated: 'bg-blue-200/60',
      text: 'text-gray-900',
      textDark: 'text-gray-950',
      border: 'border-yellow-400',
      success: 'from-green-500 to-emerald-600',
      error: 'text-red-500 bg-red-100',
    },
    animations: {
      completeNumber: 'pokeball-shake',
      victory: 'evolution-sparkle',
      cellAppear: 'poke-appear',
      background: 'pokeballs-bg',
    },
    sounds: {
      click: 'pokeball-click',
      complete: 'pokemon-cry',
      victory: 'level-up',
      error: 'faint',
      hint: 'item-found',
    },
    particles: { type: 'pokeballs', density: 20 },
  },

  dinosaur: {
    id: 'dinosaur',
    name: 'Dinosaure',
    emoji: '🦖',
    description: 'Retournez à l\'ère jurassique! ROAR!',
    colors: {
      primary: '#22c55e',
      secondary: '#16a34a',
      accent: '#86efac',
      background: '#052e16',
      backgroundGradient: 'from-green-950 via-emerald-950 to-teal-950',
      cellFixed: 'bg-gradient-to-br from-green-800 to-emerald-800',
      cellSelected: 'bg-gradient-to-br from-green-500 to-emerald-500',
      cellRelated: 'bg-green-900/40',
      text: 'text-green-100',
      textDark: 'text-green-950',
      border: 'border-green-700',
      success: 'from-yellow-500 to-amber-600',
      error: 'text-red-400 bg-red-950/40',
    },
    animations: {
      completeNumber: 'dino-stomp',
      victory: 't-rex-roar',
      cellAppear: 'fossil-reveal',
      background: 'jungle-bg',
    },
    sounds: {
      click: 'dino-step',
      complete: 'dino-growl',
      victory: 't-rex-roar',
      error: 'dino-sad',
      hint: 'egg-crack',
    },
    particles: { type: 'bones', density: 25 },
  },

  neon: {
    id: 'neon',
    name: 'Néon',
    emoji: '💜',
    description: 'Style cyberpunk néon des années 80!',
    colors: {
      primary: '#d946ef',
      secondary: '#8b5cf6',
      accent: '#22d3ee',
      background: '#0f0518',
      backgroundGradient: 'from-purple-950 via-fuchsia-950 to-cyan-950',
      cellFixed: 'bg-gradient-to-br from-purple-800 to-fuchsia-800',
      cellSelected: 'bg-gradient-to-br from-cyan-500 to-purple-500',
      cellRelated: 'bg-purple-900/40',
      text: 'text-cyan-100',
      textDark: 'text-purple-950',
      border: 'border-fuchsia-500',
      success: 'from-green-400 to-cyan-500',
      error: 'text-pink-400 bg-pink-950/40',
    },
    animations: {
      completeNumber: 'neon-flash',
      victory: 'cyber-explosion',
      cellAppear: 'glitch-in',
      background: 'neon-pulse-bg',
    },
    sounds: {
      click: 'synth-beep',
      complete: 'laser-shot',
      victory: 'synth-wave',
      error: 'static',
      hint: 'power-up',
    },
    particles: { type: 'neon', density: 40 },
  },

  magic: {
    id: 'magic',
    name: 'Magie',
    emoji: '🔮',
    description: 'Invoquez la magie mystique et enchantée!',
    colors: {
      primary: '#9333ea',
      secondary: '#c084fc',
      accent: '#fbbf24',
      background: '#1e0a33',
      backgroundGradient: 'from-purple-950 via-indigo-950 to-violet-950',
      cellFixed: 'bg-gradient-to-br from-purple-800 to-indigo-800',
      cellSelected: 'bg-gradient-to-br from-purple-500 to-pink-500',
      cellRelated: 'bg-purple-900/40',
      text: 'text-purple-100',
      textDark: 'text-purple-950',
      border: 'border-purple-500',
      success: 'from-yellow-400 to-amber-500',
      error: 'text-red-400 bg-red-950/40',
    },
    animations: {
      completeNumber: 'spell-cast',
      victory: 'magical-explosion',
      cellAppear: 'poof-in',
      background: 'stars-twinkle-bg',
    },
    sounds: {
      click: 'wand-swish',
      complete: 'spell-chime',
      victory: 'magical-fanfare',
      error: 'potion-bubble',
      hint: 'crystal-ball',
    },
    particles: { type: 'stars', density: 50 },
  },
};

export const getRandomTheme = (): ThemeType => {
  const themes = Object.keys(THEMES) as ThemeType[];
  return themes[Math.floor(Math.random() * themes.length)];
};

export const getThemeByIndex = (index: number): ThemeType => {
  const themes = Object.keys(THEMES) as ThemeType[];
  return themes[index % themes.length];
};
