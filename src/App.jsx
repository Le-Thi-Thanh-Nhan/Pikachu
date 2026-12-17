import React, { useState, useEffect, useRef, useCallback } from 'react';
import { THEMES } from './data/themes';
import { TOTAL_LEVELS, getLevelConfig } from './data/levels';
import { findConnectingPath, findAnyValidPair } from './utils/pathfinding';
import {
  createBoard,
  shuffleRemainingTiles,
  countRemainingTiles,
} from './utils/boardGenerator';
import { applyBoardShift } from './utils/boardShift';
import {
  playSelectSound,
  playMatchSound,
  playMismatchSound,
  playShuffleSound,
  playWinSound,
  playGameOverSound,
} from './utils/sound';
import HeaderBar from './components/HeaderBar';
import StatsBar from './components/StatsBar';
import GameBoard from './components/GameBoard';
import GameModal from './components/GameModal';
import MainMenu from './components/MainMenu';

const MAX_LEVEL_STORAGE_KEY = 'pikachu_onet_max_level';

function loadMaxUnlockedLevel() {
  try {
    const raw = localStorage.getItem(MAX_LEVEL_STORAGE_KEY);
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed >= 1 ? parsed : 1;
  } catch {
    return 1;
  }
}

const INITIAL_LIVES = 3;
const MAX_LIVES = 5;
const REVIVE_BONUS_SECONDS = 120;
const BASE_LIFE_PRICE = 2500;
const LIFE_PRICE_STEP = 1500;

const INITIAL_HINTS = 3;
const INITIAL_TIME_BOOSTS = 2;
const INITIAL_SWAPS = 2;
const INITIAL_SHUFFLES = 3;
const TIME_BOOST_SECONDS = 30;
const COMBO_WINDOW_MS = 3500;

export default function App() {
  const [screen, setScreen] = useState('menu'); // 'menu' | 'game'
  const [hasActiveGame, setHasActiveGame] = useState(false);
  const [maxUnlockedLevel, setMaxUnlockedLevel] = useState(loadMaxUnlockedLevel);

  const [themeId, setThemeId] = useState('animals');
  const [level, setLevel] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const levelConfig = getLevelConfig(level);
  const theme = THEMES[themeId];

  const [board, setBoard] = useState(() =>
    createBoard(
      levelConfig.rows,
      levelConfig.cols,
      theme.tiles,
      levelConfig.distinctTypes
    )
  );
  const [selected, setSelected] = useState(null);
  const [hintPair, setHintPair] = useState(null);
  const [mismatchPair, setMismatchPair] = useState(null);
  const [matchingPair, setMatchingPair] = useState(null);
  const [activePath, setActivePath] = useState(null);

  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [lives, setLives] = useState(INITIAL_LIVES);
  const [livesBought, setLivesBought] = useState(0);
  const [timeLeft, setTimeLeft] = useState(levelConfig.timeSeconds);
  const [maxTime, setMaxTime] = useState(levelConfig.timeSeconds);

  const [hintsLeft, setHintsLeft] = useState(INITIAL_HINTS);
  const [timeBoostsLeft, setTimeBoostsLeft] = useState(INITIAL_TIME_BOOSTS);
  const [swapsLeft, setSwapsLeft] = useState(INITIAL_SWAPS);
  const [swapMode, setSwapMode] = useState(false);
  const [shufflesLeft, setShufflesLeft] = useState(INITIAL_SHUFFLES);

  const [isPaused, setIsPaused] = useState(false);
  const [status, setStatus] = useState('playing'); // 'playing' | 'revive' | 'won' | 'lost'
  const [toast, setToast] = useState('');

  const lastMatchTimeRef = useRef(0);
  const resolveTimeoutRef = useRef(null);
  const mismatchTimeoutRef = useRef(null);
  const toastTimeoutRef = useRef(null);

  const clearPendingTimers = useCallback(() => {
    if (resolveTimeoutRef.current) {
      clearTimeout(resolveTimeoutRef.current);
      resolveTimeoutRef.current = null;
    }
    if (mismatchTimeoutRef.current) {
      clearTimeout(mismatchTimeoutRef.current);
      mismatchTimeoutRef.current = null;
    }
  }, []);

  const showToast = useCallback((msg) => {
    setToast(msg);
    if (toastTimeoutRef.current) {
      clearTimeout(toastTimeoutRef.current);
    }
    toastTimeoutRef.current = setTimeout(() => {
      setToast('');
    }, 2400);
  }, []);

  const setupLevelBoard = useCallback(
    (targetLevel, targetThemeId, { resetRun = false } = {}) => {
      clearPendingTimers();
      const nextCfg = getLevelConfig(targetLevel);
      const nextTheme = THEMES[targetThemeId];

      setLevel(nextCfg.level);
      setBoard(
        createBoard(
          nextCfg.rows,
          nextCfg.cols,
          nextTheme.tiles,
          nextCfg.distinctTypes
        )
      );
      setSelected(null);
      setHintPair(null);
      setMismatchPair(null);
      setMatchingPair(null);
      setActivePath(null);
      setSwapMode(false);
      setCombo(0);
      setTimeLeft(nextCfg.timeSeconds);
      setMaxTime(nextCfg.timeSeconds);
      setIsPaused(false);
      setStatus('playing');
      setHasActiveGame(true);
      lastMatchTimeRef.current = 0;

      if (resetRun) {
        setScore(0);
        setLives(INITIAL_LIVES);
        setLivesBought(0);
        setHintsLeft(INITIAL_HINTS);
        setTimeBoostsLeft(INITIAL_TIME_BOOSTS);
        setSwapsLeft(INITIAL_SWAPS);
        setShufflesLeft(INITIAL_SHUFFLES);
      } else {
        // Thưởng thêm +1 đạo cụ mỗi khi qua màn (tối đa 5)
        setHintsLeft((v) => Math.min(5, v + 1));
        setTimeBoostsLeft((v) => Math.min(5, v + 1));
        setSwapsLeft((v) => Math.min(5, v + 1));
        setShufflesLeft((v) => Math.min(5, v + 1));
      }
    },
    [clearPendingTimers]
  );

  // Bộ đếm thời gian
  useEffect(() => {
    if (screen !== 'game' || status !== 'playing' || isPaused) return undefined;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          if (lives > 0) {
            setStatus('revive');
          } else {
            setStatus('lost');
          }
          playGameOverSound(soundEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [screen, status, isPaused, lives, soundEnabled]);

  useEffect(() => {
    return () => {
      clearPendingTimers();
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, [clearPendingTimers]);

  const handleChangeTheme = (nextThemeId) => {
    if (nextThemeId === themeId) return;
    setThemeId(nextThemeId);
    if (screen === 'game') {
      setupLevelBoard(level, nextThemeId, { resetRun: true });
    }
  };

  const handleSelectLevelFromMenu = (targetLevel) => {
    setupLevelBoard(targetLevel, themeId, { resetRun: true });
    setScreen('game');
  };

  const handleOpenMenu = () => {
    if (status === 'playing') {
      setIsPaused(true);
    }
    setScreen('menu');
  };

  const handleResumeFromMenu = () => {
    setIsPaused(false);
    setScreen('game');
  };

  const handleSelectTile = (r, c) => {
    if (status !== 'playing' || isPaused || matchingPair) return;
    if (!board[r]?.[c]) return;

    // Bỏ chọn nếu nhấn lại ô đang chọn
    if (selected && selected.r === r && selected.c === c) {
      setSelected(null);
      return;
    }

    if (!selected) {
      setSelected({ r, c });
      playSelectSound(soundEnabled);
      return;
    }

    const posA = selected;
    const posB = { r, c };

    // Chế độ đạo cụ Hoán đổi 2 ô thú
    if (swapMode) {
      setBoard((prevBoard) => {
        const nextBoard = prevBoard.map((row) => [...row]);
        const temp = nextBoard[posA.r][posA.c];
        nextBoard[posA.r][posA.c] = nextBoard[posB.r][posB.c];
        nextBoard[posB.r][posB.c] = temp;

        if (!findAnyValidPair(nextBoard)) {
          showToast('Sau hoán đổi chưa có cặp nối — Đã tự động đảo bảng!');
          return shuffleRemainingTiles(nextBoard);
        }
        return nextBoard;
      });
      setSelected(null);
      setHintPair(null);
      setSwapMode(false);
      setSwapsLeft((prev) => Math.max(0, prev - 1));
      playShuffleSound(soundEnabled);
      showToast('Đã hoán đổi vị trí 2 ô!');
      return;
    }

    const path = findConnectingPath(board, posA, posB);

    if (path) {
      const now = Date.now();
      const nextCombo =
        now - lastMatchTimeRef.current <= COMBO_WINDOW_MS ? combo + 1 : 1;
      lastMatchTimeRef.current = now;

      const gained = 100 * nextCombo;
      setCombo(nextCombo);
      setScore((prev) => prev + gained);
      setSelected(null);
      setHintPair(null);
      setMatchingPair({ a: posA, b: posB });
      setActivePath(path);
      playMatchSound(soundEnabled, nextCombo);

      resolveTimeoutRef.current = setTimeout(() => {
        setBoard((prevBoard) => {
          const nextBoard = prevBoard.map((row) => [...row]);
          nextBoard[posA.r][posA.c] = null;
          nextBoard[posB.r][posB.c] = null;

          const shiftedBoard = applyBoardShift(
            nextBoard,
            levelConfig.shiftMode.id
          );

          const remaining = countRemainingTiles(shiftedBoard);
          if (remaining === 0) {
            setStatus('won');
            setScore((s) => s + timeLeft * 10);
            setMaxUnlockedLevel((prevMax) => {
              const nextMax = Math.min(TOTAL_LEVELS, Math.max(prevMax, level + 1));
              try {
                localStorage.setItem(MAX_LEVEL_STORAGE_KEY, String(nextMax));
              } catch {
                // Bỏ qua nếu localStorage bị chặn
              }
              return nextMax;
            });
            playWinSound(soundEnabled);
            return shiftedBoard;
          }

          if (!findAnyValidPair(shiftedBoard)) {
            playShuffleSound(soundEnabled);
            showToast('Không còn nước đi — Đã tự động đảo bảng!');
            return shuffleRemainingTiles(shiftedBoard);
          }

          return shiftedBoard;
        });

        setMatchingPair(null);
        setActivePath(null);
        resolveTimeoutRef.current = null;
      }, 280);
    } else {
      setCombo(0);
      setSelected(null);
      setMismatchPair({ a: posA, b: posB });
      playMismatchSound(soundEnabled);

      if (mismatchTimeoutRef.current) {
        clearTimeout(mismatchTimeoutRef.current);
      }
      mismatchTimeoutRef.current = setTimeout(() => {
        setMismatchPair(null);
        mismatchTimeoutRef.current = null;
      }, 360);
    }
  };

  const lifePrice = BASE_LIFE_PRICE + livesBought * LIFE_PRICE_STEP;
  const canBuyLife = score >= lifePrice && lives < MAX_LIVES;

  const handleBuyLife = () => {
    if (!canBuyLife || status !== 'playing' || isPaused) return;
    setScore((prev) => prev - lifePrice);
    setLives((prev) => prev + 1);
    setLivesBought((prev) => prev + 1);
    playWinSound(soundEnabled);
    showToast('Đã đổi +1 mạng thành công!');
  };

  const handleRevive = () => {
    if (lives <= 0) return;
    setLives((prev) => prev - 1);
    setTimeLeft(REVIVE_BONUS_SECONDS);
    setMaxTime((prev) => Math.max(prev, REVIVE_BONUS_SECONDS));
    setStatus('playing');
    setSelected(null);
    setSwapMode(false);
    playShuffleSound(soundEnabled);
    showToast('Đã hồi sinh! +2 phút chơi tiếp.');
  };

  const handleHint = () => {
    if (status !== 'playing' || isPaused || hintsLeft <= 0 || matchingPair) return;
    const pair = findAnyValidPair(board);
    if (!pair) {
      setBoard((prev) => shuffleRemainingTiles(prev));
      playShuffleSound(soundEnabled);
      showToast('Không có cặp hợp lệ — Đã đảo bảng!');
      return;
    }
    setHintPair({ a: pair.a, b: pair.b });
    setHintsLeft((prev) => prev - 1);
    playSelectSound(soundEnabled);
  };

  const handleTimeBoost = () => {
    if (status !== 'playing' || isPaused || timeBoostsLeft <= 0) return;
    setTimeLeft((prev) => prev + TIME_BOOST_SECONDS);
    setMaxTime((prev) => Math.max(prev, timeLeft + TIME_BOOST_SECONDS));
    setTimeBoostsLeft((prev) => prev - 1);
    playSelectSound(soundEnabled);
    showToast(`Đã cộng thêm +${TIME_BOOST_SECONDS} giây!`);
  };

  const handleToggleSwapMode = () => {
    if (status !== 'playing' || isPaused || matchingPair) return;
    if (!swapMode && swapsLeft <= 0) return;
    setSelected(null);
    setSwapMode((prev) => !prev);
  };

  const handleShuffle = () => {
    if (status !== 'playing' || isPaused || shufflesLeft <= 0 || matchingPair) return;
    setSelected(null);
    setHintPair(null);
    setSwapMode(false);
    setBoard((prev) => shuffleRemainingTiles(prev));
    setShufflesLeft((prev) => prev - 1);
    playShuffleSound(soundEnabled);
    showToast('Đã đảo vị trí các hình còn lại!');
  };

  const remainingPairs = countRemainingTiles(board) / 2;
  const totalPairs = (levelConfig.rows * levelConfig.cols) / 2;

  if (screen === 'menu') {
    return (
      <MainMenu
        themeId={themeId}
        onChangeTheme={handleChangeTheme}
        maxUnlockedLevel={maxUnlockedLevel}
        currentLevel={level}
        hasActiveGame={hasActiveGame}
        onResumeCurrent={handleResumeFromMenu}
        onSelectLevel={handleSelectLevelFromMenu}
      />
    );
  }

  return (
    <div className="app-shell">
      <div className="app-container">
        <HeaderBar
          themeId={themeId}
          onChangeTheme={handleChangeTheme}
          levelConfig={levelConfig}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
          onOpenMenu={handleOpenMenu}
        />

        <StatsBar
          score={score}
          combo={combo}
          lives={lives}
          maxLives={MAX_LIVES}
          lifePrice={lifePrice}
          canBuyLife={canBuyLife}
          remainingPairs={remainingPairs}
          totalPairs={totalPairs}
          timeLeft={timeLeft}
          maxTime={maxTime}
          hintsLeft={hintsLeft}
          timeBoostsLeft={timeBoostsLeft}
          swapsLeft={swapsLeft}
          swapMode={swapMode}
          shufflesLeft={shufflesLeft}
          isPaused={isPaused}
          status={status}
          onBuyLife={handleBuyLife}
          onHint={handleHint}
          onTimeBoost={handleTimeBoost}
          onToggleSwapMode={handleToggleSwapMode}
          onShuffle={handleShuffle}
          onTogglePause={() => setIsPaused((prev) => !prev)}
          onRestart={() => setupLevelBoard(level, themeId, { resetRun: true })}
        />

        {toast && (
          <div className="toast-banner" role="status" aria-live="polite">
            {toast}
          </div>
        )}

        <main className="main-stage">
          <GameBoard
            board={board}
            selected={selected}
            hintPair={hintPair}
            mismatchPair={mismatchPair}
            matchingPair={matchingPair}
            activePath={activePath}
            swapMode={swapMode}
            isPaused={isPaused}
            onSelectTile={handleSelectTile}
          />
        </main>

        <footer className="app-footer">
          <span>
            Chủ đề: <strong>{theme.badge} {theme.name}</strong> · Bảng 16×8 (10 phút/ván) · Đổi mạng bằng điểm (tối đa {MAX_LIVES} mạng).
          </span>
        </footer>
      </div>

      <GameModal
        status={status}
        isPaused={isPaused}
        level={level}
        lives={lives}
        score={score}
        timeLeft={timeLeft}
        onResume={() => setIsPaused(false)}
        onRevive={handleRevive}
        onNextLevel={() => setupLevelBoard(level + 1, themeId, { resetRun: false })}
        onRestart={() => setupLevelBoard(level, themeId, { resetRun: true })}
        onOpenMenu={handleOpenMenu}
      />
    </div>
  );
}
