import React, { useState, useEffect, useRef, useCallback } from 'react';
import { THEMES, DIFFICULTIES } from './data/themes';
import { findConnectingPath, findAnyValidPair } from './utils/pathfinding';
import {
  createBoard,
  shuffleRemainingTiles,
  countRemainingTiles,
} from './utils/boardGenerator';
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

const INITIAL_HINTS = 3;
const INITIAL_SHUFFLES = 3;
const COMBO_WINDOW_MS = 3500;

export default function App() {
  const [themeId, setThemeId] = useState('animals');
  const [difficultyId, setDifficultyId] = useState('easy');
  const [soundEnabled, setSoundEnabled] = useState(true);

  const difficulty = DIFFICULTIES[difficultyId];
  const theme = THEMES[themeId];

  const [board, setBoard] = useState(() =>
    createBoard(
      DIFFICULTIES.easy.rows,
      DIFFICULTIES.easy.cols,
      THEMES.animals.tiles,
      DIFFICULTIES.easy.distinctTypes
    )
  );
  const [selected, setSelected] = useState(null);
  const [hintPair, setHintPair] = useState(null);
  const [mismatchPair, setMismatchPair] = useState(null);
  const [matchingPair, setMatchingPair] = useState(null);
  const [activePath, setActivePath] = useState(null);

  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(DIFFICULTIES.easy.timeSeconds);
  const [hintsLeft, setHintsLeft] = useState(INITIAL_HINTS);
  const [shufflesLeft, setShufflesLeft] = useState(INITIAL_SHUFFLES);
  const [isPaused, setIsPaused] = useState(false);
  const [status, setStatus] = useState('playing'); // 'playing' | 'won' | 'lost'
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

  const startNewGame = useCallback(
    (nextThemeId = themeId, nextDifficultyId = difficultyId) => {
      clearPendingTimers();
      const nextDiff = DIFFICULTIES[nextDifficultyId];
      const nextTheme = THEMES[nextThemeId];

      setBoard(
        createBoard(
          nextDiff.rows,
          nextDiff.cols,
          nextTheme.tiles,
          nextDiff.distinctTypes
        )
      );
      setSelected(null);
      setHintPair(null);
      setMismatchPair(null);
      setMatchingPair(null);
      setActivePath(null);
      setScore(0);
      setCombo(0);
      setTimeLeft(nextDiff.timeSeconds);
      setHintsLeft(INITIAL_HINTS);
      setShufflesLeft(INITIAL_SHUFFLES);
      setIsPaused(false);
      setStatus('playing');
      lastMatchTimeRef.current = 0;
    },
    [clearPendingTimers, difficultyId, themeId]
  );

  // Bộ đếm thời gian
  useEffect(() => {
    if (status !== 'playing' || isPaused) return undefined;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setStatus('lost');
          playGameOverSound(soundEnabled);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [status, isPaused, soundEnabled]);

  useEffect(() => {
    return () => {
      clearPendingTimers();
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, [clearPendingTimers]);

  const handleChangeTheme = (nextThemeId) => {
    if (nextThemeId === themeId) return;
    setThemeId(nextThemeId);
    startNewGame(nextThemeId, difficultyId);
  };

  const handleChangeDifficulty = (nextDiffId) => {
    if (nextDiffId === difficultyId) return;
    setDifficultyId(nextDiffId);
    startNewGame(themeId, nextDiffId);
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

          const remaining = countRemainingTiles(nextBoard);
          if (remaining === 0) {
            setStatus('won');
            setScore((s) => s + timeLeft * 10);
            playWinSound(soundEnabled);
            return nextBoard;
          }

          if (!findAnyValidPair(nextBoard)) {
            playShuffleSound(soundEnabled);
            showToast('Không còn nước đi — Đã tự động đảo bảng!');
            return shuffleRemainingTiles(nextBoard);
          }

          return nextBoard;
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

  const handleShuffle = () => {
    if (status !== 'playing' || isPaused || shufflesLeft <= 0 || matchingPair) return;
    setSelected(null);
    setHintPair(null);
    setBoard((prev) => shuffleRemainingTiles(prev));
    setShufflesLeft((prev) => prev - 1);
    playShuffleSound(soundEnabled);
    showToast('Đã đảo vị trí các hình còn lại!');
  };

  const remainingPairs = countRemainingTiles(board) / 2;
  const totalPairs = (difficulty.rows * difficulty.cols) / 2;

  return (
    <div className="app-shell">
      <div className="app-container">
        <HeaderBar
          themeId={themeId}
          onChangeTheme={handleChangeTheme}
          difficultyId={difficultyId}
          onChangeDifficulty={handleChangeDifficulty}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled((prev) => !prev)}
        />

        <StatsBar
          score={score}
          combo={combo}
          remainingPairs={remainingPairs}
          totalPairs={totalPairs}
          timeLeft={timeLeft}
          maxTime={difficulty.timeSeconds}
          hintsLeft={hintsLeft}
          shufflesLeft={shufflesLeft}
          isPaused={isPaused}
          status={status}
          onHint={handleHint}
          onShuffle={handleShuffle}
          onTogglePause={() => setIsPaused((prev) => !prev)}
          onRestart={() => startNewGame()}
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
            isPaused={isPaused}
            onSelectTile={handleSelectTile}
          />
        </main>

        <footer className="app-footer">
          <span>
            Chủ đề hiện tại: <strong>{theme.badge} {theme.name}</strong> · Chọn 2 hình giống nhau nối được bằng tối đa 3 đoạn thẳng để làm chúng biến mất.
          </span>
        </footer>
      </div>

      <GameModal
        status={status}
        isPaused={isPaused}
        score={score}
        timeLeft={timeLeft}
        onResume={() => setIsPaused(false)}
        onRestart={() => startNewGame()}
      />
    </div>
  );
}
