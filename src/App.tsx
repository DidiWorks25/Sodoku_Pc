import { useState, useEffect, useCallback, useMemo } from 'react';
import { Moon, Sun, RotateCcw, Check, HelpCircle, Timer, Trophy, Volume2, VolumeX, Star, ChevronRight, Sparkles, Gamepad2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { toast } from 'sonner';
import { motion, AnimatePresence } from 'framer-motion';
import Confetti from 'react-confetti';
import './App.css';

// Import des thèmes et composants
import { type ThemeType, THEMES, getThemeByIndex } from './themes';
import { ParticleBackground } from './components/ParticleBackground';
import { NumberCompleteAnimation } from './components/NumberCompleteAnimation';
import { useSound } from './hooks/useSound';

// ==================== TYPES ====================
interface Cell {
  value: number;
  isFixed: boolean;
  isValid: boolean;
}

type Grid = Cell[][];
type Difficulty = 'easy' | 'medium' | 'hard';

interface GameState {
  grid: Grid;
  difficulty: Difficulty;
  elapsedTime: number;
  gameWon: boolean;
  totalScore: number;
  gamesWon: number;
  currentLevel: number;
  currentTheme: ThemeType;
}

// ==================== CONSTANTES ====================
const DIFFICULTY_CELLS = { easy: 38, medium: 30, hard: 22 };
const STORAGE_KEY = 'sudoku-game-state-v3';
const SCORE_STORAGE_KEY = 'sudoku-score-data-v2';
const LEVELS_PER_THEME_CHANGE = 3; // Change de thème tous les 3 niveaux

// ==================== FONCTIONS UTILITAIRES ====================
const createEmptyGrid = (): Grid => 
  Array.from({ length: 9 }, () =>
    Array.from({ length: 9 }, () => ({ value: 0, isFixed: false, isValid: true }))
  );

const isValidPlacement = (grid: Grid, row: number, col: number, num: number): boolean => {
  for (let x = 0; x < 9; x++) {
    if (x !== col && grid[row][x].value === num) return false;
    if (x !== row && grid[x][col].value === num) return false;
  }
  const startRow = row - (row % 3), startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const r = startRow + i, c = startCol + j;
      if ((r !== row || c !== col) && grid[r][c].value === num) return false;
    }
  }
  return true;
};

const solveGrid = (grid: number[][]): boolean => {
  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      if (grid[row][col] === 0) {
        for (let num = 1; num <= 9; num++) {
          if (isValidPlacementNum(grid, row, col, num)) {
            grid[row][col] = num;
            if (solveGrid(grid)) return true;
            grid[row][col] = 0;
          }
        }
        return false;
      }
    }
  }
  return true;
};

const isValidPlacementNum = (grid: number[][], row: number, col: number, num: number): boolean => {
  for (let x = 0; x < 9; x++) {
    if (grid[row][x] === num || grid[x][col] === num) return false;
  }
  const startRow = row - (row % 3), startCol = col - (col % 3);
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      if (grid[startRow + i][startCol + j] === num) return false;
    }
  }
  return true;
};

const generatePuzzle = (difficulty: Difficulty): Grid => {
  const solution = Array.from({ length: 9 }, () => Array(9).fill(0));
  
  for (let i = 0; i < 9; i += 3) {
    const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9].sort(() => Math.random() - 0.5);
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        solution[i + r][i + c] = nums[r * 3 + c];
      }
    }
  }
  
  solveGrid(solution);
  
  const cellsToKeep = DIFFICULTY_CELLS[difficulty];
  const positions = Array.from({ length: 81 }, (_, i) => [Math.floor(i / 9), i % 9] as const)
    .sort(() => Math.random() - 0.5)
    .slice(0, cellsToKeep);
  
  const puzzle = createEmptyGrid();
  positions.forEach(([row, col]) => {
    puzzle[row][col] = { value: solution[row][col], isFixed: true, isValid: true };
  });
  
  return puzzle;
};

const isGridComplete = (grid: Grid): boolean => 
  grid.every(row => row.every(cell => cell.value !== 0 && cell.isValid));

const formatTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
};

// ==================== EFFETS DE JOIE ====================
const JOY_EFFECTS = [
  { threshold: 100, emoji: '🎉', title: 'Débutant', color: '#22c55e' },
  { threshold: 200, emoji: '✨', title: 'Apprenti', color: '#3b82f6' },
  { threshold: 300, emoji: '⚡', title: 'Expert', color: '#8b5cf6' },
  { threshold: 500, emoji: '🔥', title: 'Maître', color: '#f97316' },
  { threshold: 1000, emoji: '🏆', title: 'Légende', color: '#eab308' },
];

// ==================== COMPOSANT PRINCIPAL ====================
function App() {
  // États
  const [grid, setGrid] = useState<Grid>(createEmptyGrid);
  const [selectedCell, setSelectedCell] = useState<{ row: number; col: number } | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [difficulty, setDifficulty] = useState<Difficulty>('medium');
  const [gameWon, setGameWon] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  
  // Thème actuel
  const [currentTheme, setCurrentTheme] = useState<ThemeType>('fire');
  const theme = THEMES[currentTheme];
  
  // Score et niveaux
  const [totalScore, setTotalScore] = useState(0);
  const [gamesWon, setGamesWon] = useState(0);
  const [currentLevel, setCurrentLevel] = useState(1);
  const [sessionScore, setSessionScore] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);
  const [lastMilestone, setLastMilestone] = useState(0);
  const [showMilestone, setShowMilestone] = useState<{ threshold: number; title: string; emoji: string } | null>(null);
  
  // Animation nombre complet
  const [completingNumber, setCompletingNumber] = useState<number | null>(null);
  const [showNumberAnimation, setShowNumberAnimation] = useState(false);
  
  // Sons
  const { playClick, playComplete, playVictory, playError, playHint } = useSound(soundEnabled);

  // Charger données
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    const savedScore = localStorage.getItem(SCORE_STORAGE_KEY);
    
    if (saved) {
      try {
        const state: GameState = JSON.parse(saved);
        setGrid(state.grid);
        setDifficulty(state.difficulty);
        setElapsedTime(state.elapsedTime);
        setGameWon(state.gameWon);
        setCurrentLevel(state.currentLevel || 1);
        setCurrentTheme(state.currentTheme || 'fire');
        if (!state.gameWon) setIsTimerRunning(true);
      } catch {
        newGame('medium', 1, 'fire');
      }
    } else {
      newGame('medium', 1, 'fire');
    }
    
    if (savedScore) {
      try {
        const scoreData = JSON.parse(savedScore);
        setTotalScore(scoreData.totalScore || 0);
        setGamesWon(scoreData.gamesWon || 0);
        setLastMilestone(scoreData.lastMilestone || 0);
      } catch {}
    }
    
    setIsLoaded(true);
  }, []);

  // Sauvegarder
  useEffect(() => {
    if (isLoaded) {
      const state: GameState = { 
        grid, 
        difficulty, 
        elapsedTime, 
        gameWon, 
        totalScore, 
        gamesWon,
        currentLevel,
        currentTheme,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      localStorage.setItem(SCORE_STORAGE_KEY, JSON.stringify({ totalScore, gamesWon, lastMilestone }));
    }
  }, [grid, difficulty, elapsedTime, gameWon, totalScore, gamesWon, lastMilestone, currentLevel, currentTheme, isLoaded]);

  // Timer
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerRunning && !gameWon) {
      interval = setInterval(() => setElapsedTime(t => t + 1), 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, gameWon]);

  // Mode sombre
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  // Calculer score de la partie
  const calculateGameScore = useCallback((): number => {
    const baseScore = { easy: 50, medium: 100, hard: 150 }[difficulty];
    const timeBonus = Math.max(0, 600 - elapsedTime);
    const hintPenalty = hintsUsed * 10;
    const noErrorsBonus = stats.errors === 0 ? 50 : 0;
    const levelBonus = currentLevel * 10;
    return Math.max(10, baseScore + Math.floor(timeBonus / 10) - hintPenalty + noErrorsBonus + levelBonus);
  }, [difficulty, elapsedTime, hintsUsed, currentLevel]);

  // Déterminer le thème pour le niveau suivant
  const getThemeForLevel = (level: number): ThemeType => {
    return getThemeByIndex(Math.floor((level - 1) / LEVELS_PER_THEME_CHANGE));
  };

  // Nouvelle partie
  const newGame = useCallback((diff: Difficulty = difficulty, level: number = currentLevel, forcedTheme?: ThemeType) => {
    const newTheme = forcedTheme || getThemeForLevel(level);
    setCurrentTheme(newTheme);
    setGrid(generatePuzzle(diff));
    setSelectedCell(null);
    setGameWon(false);
    setElapsedTime(0);
    setHintsUsed(0);
    setSessionScore(0);
    setShowMilestone(null);
    setIsTimerRunning(true);
    toast.info(
      <div className="text-center">
        <div className="text-lg mb-1">{THEMES[newTheme].emoji} Niveau {level}</div>
        <div className="text-sm opacity-80">Thème: {THEMES[newTheme].name}</div>
      </div>,
      { duration: 3000 }
    );
  }, [difficulty, currentLevel]);

  // Passer au niveau suivant
  const nextLevel = useCallback(() => {
    const nextLevelNum = currentLevel + 1;
    setCurrentLevel(nextLevelNum);
    newGame(difficulty, nextLevelNum);
  }, [currentLevel, difficulty, newGame]);

  // Sélection cellule
  const handleCellClick = useCallback((row: number, col: number) => {
    if (!grid[row][col].isFixed && !gameWon) {
      setSelectedCell({ row, col });
      playClick(currentTheme);
    }
  }, [grid, gameWon, currentTheme, playClick]);

  // Compter les occurrences de chaque chiffre
  const numberCounts = useMemo(() => {
    const counts: Record<number, number> = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0, 7: 0, 8: 0, 9: 0 };
    grid.flat().forEach(cell => {
      if (cell.value > 0) counts[cell.value]++;
    });
    return counts;
  }, [grid]);

  // Vérifier si un nombre vient d'être complété
  const previousCountsRef = useMemo(() => ({ current: numberCounts }), []);
  
  useEffect(() => {
    // Vérifier si un nombre vient d'atteindre 9
    for (let num = 1; num <= 9; num++) {
      if (numberCounts[num] === 9 && previousCountsRef.current[num] < 9) {
        setCompletingNumber(num);
        setShowNumberAnimation(true);
        playComplete(currentTheme);
        toast.success(
          <div className="flex items-center gap-2">
            <span className="text-2xl">{theme.emoji}</span>
            <span>Le {num} est complet!</span>
          </div>,
          { duration: 2000 }
        );
      }
    }
    previousCountsRef.current = { ...numberCounts };
  }, [numberCounts, currentTheme, playComplete, theme.emoji]);

  // Entrée nombre
  const handleNumberInput = useCallback((num: number) => {
    if (!selectedCell || gameWon) return;
    const { row, col } = selectedCell;
    if (grid[row][col].isFixed) return;

    const isValid = num === 0 || isValidPlacement(grid, row, col, num);
    
    if (!isValid && num !== 0) {
      playError(currentTheme);
    }

    setGrid(prev => {
      const newGrid = prev.map(r => [...r]);
      newGrid[row][col] = {
        ...newGrid[row][col],
        value: num,
        isValid,
      };
      return newGrid;
    });
    
    if (num !== 0 && isValid) {
      playClick(currentTheme);
    }
  }, [selectedCell, grid, gameWon, currentTheme, playClick, playError]);

  // Clavier
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameWon) return;
      
      if (e.key >= '1' && e.key <= '9') {
        handleNumberInput(parseInt(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
        handleNumberInput(0);
      } else if (selectedCell) {
        const { row, col } = selectedCell;
        switch (e.key) {
          case 'ArrowUp': setSelectedCell({ row: Math.max(0, row - 1), col }); break;
          case 'ArrowDown': setSelectedCell({ row: Math.min(8, row + 1), col }); break;
          case 'ArrowLeft': setSelectedCell({ row, col: Math.max(0, col - 1) }); break;
          case 'ArrowRight': setSelectedCell({ row, col: Math.min(8, col + 1) }); break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNumberInput, selectedCell, gameWon]);

  // Indice
  const getHint = useCallback(() => {
    if (gameWon) return;
    
    const solution = grid.map(row => row.map(c => c.value));
    solveGrid(solution);
    
    const emptyCells: { row: number; col: number }[] = [];
    for (let r = 0; r < 9; r++) {
      for (let c = 0; c < 9; c++) {
        if (grid[r][c].value === 0 || !grid[r][c].isValid) {
          emptyCells.push({ row: r, col: c });
        }
      }
    }
    
    if (emptyCells.length === 0) return;
    
    const cell = emptyCells[Math.floor(Math.random() * emptyCells.length)];
    setGrid(prev => {
      const newGrid = prev.map(r => [...r]);
      newGrid[cell.row][cell.col] = {
        ...newGrid[cell.row][cell.col],
        value: solution[cell.row][cell.col],
        isValid: true,
      };
      return newGrid;
    });
    setSelectedCell(cell);
    setHintsUsed(h => h + 1);
    playHint(currentTheme);
    toast.success('Indice appliqué !');
  }, [grid, gameWon, currentTheme, playHint]);

  // Vérifier grille
  const checkGrid = useCallback(() => {
    const complete = isGridComplete(grid);
    const hasErrors = grid.some(row => row.some(c => !c.isValid && c.value !== 0));
    
    if (complete) {
      toast.success('Parfait ! La grille est complète et valide !');
    } else if (hasErrors) {
      playError(currentTheme);
      toast.error('Il y a des erreurs dans la grille...');
    } else {
      toast.info('Continuez ! La grille n\'est pas encore complète.');
    }
  }, [grid, currentTheme, playError]);

  // Stats
  const stats = useMemo(() => ({
    filled: grid.flat().filter(c => c.value !== 0).length,
    total: 81,
    errors: grid.flat().filter(c => !c.isValid && c.value !== 0).length,
  }), [grid]);

  // Vérifier victoire et mettre à jour score
  useEffect(() => {
    if (isGridComplete(grid) && !gameWon) {
      setGameWon(true);
      setIsTimerRunning(false);
      
      const gameScore = calculateGameScore();
      const newTotalScore = totalScore + gameScore;
      const newGamesWon = gamesWon + 1;
      
      setTotalScore(newTotalScore);
      setGamesWon(newGamesWon);
      setSessionScore(gameScore);
      
      playVictory(currentTheme);
      
      // Vérifier les paliers
      const newMilestone = JOY_EFFECTS.find(e => newTotalScore >= e.threshold && e.threshold > lastMilestone);
      if (newMilestone) {
        setLastMilestone(newMilestone.threshold);
        setShowMilestone({ threshold: newMilestone.threshold, title: newMilestone.title, emoji: newMilestone.emoji });
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 5000);
      } else {
        setShowConfetti(true);
        setTimeout(() => setShowConfetti(false), 3000);
      }
      
      toast.success(
        <div className="text-center">
          <div className="text-2xl mb-2">{theme.emoji}</div>
          <div className="font-bold">Niveau {currentLevel} terminé!</div>
          <div className="text-sm">+{gameScore} points!</div>
          <div className="text-xs mt-1">Score total: {newTotalScore}</div>
        </div>,
        { duration: 5000 }
      );
    }
  }, [grid, gameWon, calculateGameScore, totalScore, gamesWon, lastMilestone, currentTheme, playVictory, theme.emoji, currentLevel]);

  // Prochain palier
  const nextMilestone = JOY_EFFECTS.find(e => e.threshold > totalScore);

  // Rendu cellule avec style du thème
  const renderCell = useCallback((cell: Cell, row: number, col: number) => {
    const isSelected = selectedCell?.row === row && selectedCell?.col === col;
    const isRelated = selectedCell && (
      selectedCell.row === row || 
      selectedCell.col === col ||
      (Math.floor(selectedCell.row / 3) === Math.floor(row / 3) && 
       Math.floor(selectedCell.col / 3) === Math.floor(col / 3))
    );
    const isThickRight = (col + 1) % 3 === 0 && col !== 8;
    const isThickBottom = (row + 1) % 3 === 0 && row !== 8;

    const baseClasses = 'w-9 h-9 sm:w-11 sm:h-11 flex items-center justify-center text-lg sm:text-xl font-semibold transition-all duration-100 border';
    const borderClasses = `${isThickRight ? 'border-r-4 ' : 'border-r '}${isThickBottom ? 'border-b-4 ' : 'border-b '}`;
    
    let stateClasses = '';
    if (cell.isFixed) {
      stateClasses = `${theme.colors.cellFixed} ${theme.colors.text}`;
    } else if (isSelected) {
      stateClasses = `${theme.colors.cellSelected} text-white scale-105 z-10 shadow-lg`;
    } else if (isRelated) {
      stateClasses = `${theme.colors.cellRelated} ${theme.colors.text}`;
    } else {
      stateClasses = `${isDarkMode ? 'bg-gray-800/80' : 'bg-white/90'} ${theme.colors.text} hover:opacity-80`;
    }
    
    if (!cell.isValid && cell.value !== 0) {
      stateClasses = `${theme.colors.error} animate-pulse`;
    }

    const borderColor = isDarkMode ? 'border-gray-600' : theme.colors.border;

    return (
      <motion.button
        key={`${row}-${col}`}
        onClick={() => handleCellClick(row, col)}
        disabled={cell.isFixed || gameWon}
        whileHover={!cell.isFixed && !gameWon ? { scale: 1.05 } : {}}
        whileTap={!cell.isFixed && !gameWon ? { scale: 0.95 } : {}}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: (row * 9 + col) * 0.005 }}
        className={`${baseClasses} ${borderClasses} ${borderColor} ${stateClasses}`}
      >
        {cell.value || ''}
      </motion.button>
    );
  }, [selectedCell, isDarkMode, gameWon, theme, handleCellClick]);

  if (!isLoaded) return null;

  return (
    <div className={`min-h-screen transition-colors duration-500 ${isDarkMode ? 'dark' : ''}`}>
      {/* Particules d'arrière-plan */}
      <ParticleBackground theme={currentTheme} isActive={true} />
      
      {/* Confetti */}
      {showConfetti && (
        <Confetti
          width={window.innerWidth}
          height={window.innerHeight}
          recycle={false}
          numberOfPieces={300}
          gravity={0.3}
          colors={[theme.colors.primary, theme.colors.secondary, theme.colors.accent, '#ffffff']}
        />
      )}
      
      {/* Animation nombre complet */}
      <NumberCompleteAnimation
        number={completingNumber || 0}
        theme={currentTheme}
        isVisible={showNumberAnimation}
        onComplete={() => setShowNumberAnimation(false)}
      />
      
      {/* Fond avec gradient du thème */}
      <div className={`min-h-screen bg-gradient-to-br ${theme.colors.backgroundGradient} transition-all duration-500`}>
        <div className="container mx-auto px-3 py-4 sm:py-6 min-h-screen flex flex-col items-center relative z-10">
          
          {/* Header avec Thème et Niveau */}
          <header className="w-full max-w-md flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center gap-2">
                <motion.span 
                  key={currentTheme}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  className="text-3xl"
                >
                  {theme.emoji}
                </motion.span>
                <h1 className={`text-2xl sm:text-3xl font-bold ${theme.colors.text}`}>
                  Sudoku
                </h1>
              </div>
              <div className={`flex items-center gap-2 text-xs mt-1 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                <Timer className="w-3 h-3" />
                <span className="font-mono">{formatTime(elapsedTime)}</span>
                <span className="mx-1">•</span>
                <span>{stats.filled}/{stats.total}</span>
                <span className="mx-1">•</span>
                <Gamepad2 className="w-3 h-3" />
                <span>Niveau {currentLevel}</span>
              </div>
            </div>
            
            {/* Score Display */}
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className={`flex flex-col items-end px-3 py-1.5 rounded-lg ${isDarkMode ? 'bg-gray-800/80' : 'bg-white/90'} shadow-lg backdrop-blur-sm`}
            >
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500" />
                <span className={`font-bold text-sm ${theme.colors.text}`}>
                  {totalScore}
                </span>
              </div>
              <span className={`text-[10px] ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
                {gamesWon} victoire{gamesWon > 1 ? 's' : ''}
              </span>
            </motion.div>
          </header>

          {/* Info Thème */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`w-full max-w-md mb-3 px-3 py-2 rounded-lg text-xs flex items-center justify-between ${isDarkMode ? 'bg-gray-800/80' : 'bg-white/90'} shadow-sm backdrop-blur-sm`}
          >
            <span className={theme.colors.text}>
              <Sparkles className="w-3 h-3 inline mr-1" />
              Thème: <strong style={{ color: theme.colors.primary }}>{theme.name}</strong>
            </span>
            <span className={`text-[10px] ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              {theme.description}
            </span>
          </motion.div>

          {/* Prochain palier */}
          {nextMilestone && (
            <div className={`w-full max-w-md mb-3 px-3 py-2 rounded-lg text-xs flex items-center justify-between ${isDarkMode ? 'bg-gray-800/80' : 'bg-white/90'} shadow-sm backdrop-blur-sm`}>
              <span className={theme.colors.text}>
                Prochain: <strong style={{ color: theme.colors.primary }}>{nextMilestone.threshold} pts</strong>
              </span>
              <span className="flex items-center gap-1">
                {nextMilestone.emoji} {nextMilestone.title}
              </span>
            </div>
          )}

          {/* Mode Nuit & Son */}
          <div className="flex items-center gap-3 mb-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2 rounded-lg transition-colors ${isDarkMode ? 'hover:bg-gray-800/80 text-gray-400' : 'hover:bg-white/80 text-gray-600'} backdrop-blur-sm`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </motion.button>
            <div className="flex items-center gap-2">
              <Sun className={`w-4 h-4 transition-colors ${isDarkMode ? 'text-gray-500' : 'text-yellow-500'}`} />
              <Switch checked={isDarkMode} onCheckedChange={setIsDarkMode} className="data-[state=checked]:bg-indigo-600" />
              <Moon className={`w-4 h-4 transition-colors ${isDarkMode ? 'text-indigo-400' : 'text-gray-400'}`} />
            </div>
          </div>

          {/* Difficulté */}
          <div className="flex gap-1 sm:gap-2 mb-4">
            {(['easy', 'medium', 'hard'] as Difficulty[]).map(diff => (
              <Button
                key={diff}
                variant={difficulty === diff ? 'default' : 'outline'}
                size="sm"
                onClick={() => { setDifficulty(diff); newGame(diff, currentLevel); }}
                className={`text-xs px-2 py-1 transition-all ${
                  difficulty === diff 
                    ? ''
                    : isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-800/80' : 'border-gray-300 hover:bg-white/80'
                }`}
                style={difficulty === diff ? { backgroundColor: theme.colors.primary, color: 'white' } : {}}
              >
                {diff === 'easy' ? 'Facile' : diff === 'medium' ? 'Moyen' : 'Difficile'}
              </Button>
            ))}
          </div>

          {/* Animation Milestone */}
          <AnimatePresence>
            {showMilestone && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0, opacity: 0 }}
                className="mb-4 px-6 py-3 rounded-2xl font-bold shadow-xl flex items-center gap-3"
                style={{ 
                  background: `linear-gradient(135deg, ${theme.colors.primary}, ${theme.colors.secondary})`,
                  color: 'white'
                }}
              >
                <span className="text-3xl">{showMilestone.emoji}</span>
                <div className="text-center">
                  <div className="text-lg">{showMilestone.title}!</div>
                  <div className="text-xs opacity-80">{showMilestone.threshold} points atteints!</div>
                </div>
                <span className="text-3xl">{showMilestone.emoji}</span>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Victoire avec bouton niveau suivant */}
          {gameWon && (
            <motion.div
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="mb-4 flex flex-col items-center gap-3"
            >
              <div 
                className="px-4 py-2 rounded-xl font-bold shadow-lg flex items-center gap-2"
                style={{ 
                  background: `linear-gradient(135deg, ${theme.colors.success})`,
                  color: 'white'
                }}
              >
                <Trophy className="w-5 h-5" />
                <span className="text-sm">+{sessionScore} pts! Total: {totalScore}</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={nextLevel}
                className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white shadow-lg"
                style={{ backgroundColor: theme.colors.primary }}
              >
                <span>Niveau suivant</span>
                <ChevronRight className="w-5 h-5" />
              </motion.button>
            </motion.div>
          )}

          {/* Grille */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`p-2 sm:p-3 rounded-xl shadow-2xl backdrop-blur-sm ${isDarkMode ? 'bg-gray-800/80' : 'bg-white/90'}`}
          >
            <div className={`grid grid-cols-9 gap-0 border-4 rounded-sm overflow-hidden ${isDarkMode ? 'border-gray-500' : 'border-gray-800'}`}>
              {grid.map((row, r) => row.map((cell, c) => renderCell(cell, r, c)))}
            </div>
          </motion.div>

          {/* Pavé numérique avec indicateurs */}
          <div className="mt-4 grid grid-cols-5 gap-1.5">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9].map(num => {
              const count = numberCounts[num];
              const isComplete = count === 9;
              return (
                <motion.div key={num} className="relative" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button
                    onClick={() => handleNumberInput(num)}
                    disabled={gameWon}
                    className={`w-10 h-10 sm:w-12 sm:h-12 text-lg sm:text-xl font-bold transition-all relative overflow-hidden ${
                      isComplete
                        ? 'text-white'
                        : isDarkMode 
                          ? 'text-white' 
                          : 'text-gray-800'
                    }`}
                    style={{
                      backgroundColor: isComplete ? '#22c55e' : isDarkMode ? 'rgba(55, 65, 81, 0.8)' : 'rgba(255, 255, 255, 0.9)',
                      borderColor: isDarkMode ? '#4b5563' : '#d1d5db',
                      borderWidth: '1px',
                    }}
                  >
                    {num}
                    {isComplete && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute inset-0 flex items-center justify-center bg-green-500"
                      >
                        <Check className="w-5 h-5" />
                      </motion.div>
                    )}
                  </Button>
                  {/* Compteur */}
                  <div 
                    className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full text-[8px] flex items-center justify-center font-bold text-white`}
                    style={{ backgroundColor: isComplete ? '#16a34a' : isDarkMode ? '#4b5563' : '#9ca3af' }}
                  >
                    {count}
                  </div>
                </motion.div>
              );
            })}
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button
                onClick={() => handleNumberInput(0)}
                disabled={gameWon}
                className={`w-10 h-10 sm:w-12 sm:h-12 text-lg font-bold transition-all ${
                  isDarkMode 
                    ? 'bg-red-900/50 text-red-300 hover:bg-red-900' 
                    : 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                }`}
              >
                ⌫
              </Button>
            </motion.div>
          </div>

          {/* Actions */}
          <div className="mt-4 flex flex-wrap justify-center gap-2">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={() => newGame()} 
                className="flex items-center gap-1.5 px-3 py-2 text-xs text-white"
                style={{ backgroundColor: theme.colors.primary }}
              >
                <RotateCcw className="w-4 h-4" />
                Recommencer
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={getHint} 
                disabled={gameWon} 
                variant="outline" 
                className={`flex items-center gap-1.5 px-3 py-2 text-xs ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-800/80' : 'border-gray-300 text-gray-700 hover:bg-white/80'}`}
              >
                <HelpCircle className="w-4 h-4" />
                Indice ({hintsUsed})
              </Button>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button 
                onClick={checkGrid} 
                variant="outline" 
                className={`flex items-center gap-1.5 px-3 py-2 text-xs ${isDarkMode ? 'border-gray-600 text-gray-300 hover:bg-gray-800/80' : 'border-gray-300 text-gray-700 hover:bg-white/80'}`}
              >
                <Check className="w-4 h-4" />
                Vérifier
              </Button>
            </motion.div>
          </div>

          {/* Instructions */}
          <div className={`mt-4 text-center text-xs ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            <p>Cliquez sur une cellule • Pavé numérique ou touches 1-9</p>
            <p className="mt-0.5">Flèches pour naviguer • Backspace pour effacer</p>
          </div>

          {/* Footer avec info thème */}
          <div className={`mt-6 text-center text-[10px] ${isDarkMode ? 'text-gray-500' : 'text-gray-400'}`}>
            <p>🎨 Thème actuel: {theme.name} {theme.emoji}</p>
            <p>Prochain thème au niveau {Math.ceil(currentLevel / LEVELS_PER_THEME_CHANGE) * LEVELS_PER_THEME_CHANGE + 1}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
