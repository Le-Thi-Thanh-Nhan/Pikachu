import React from 'react';
import { TOTAL_LEVELS } from '../data/levels';

export default function GameModal({
  status,
  isPaused,
  level,
  lives,
  score,
  timeLeft,
  onResume,
  onRevive,
  onNextLevel,
  onRestart,
  onOpenMenu,
}) {
  if (status === 'playing' && !isPaused) return null;

  let title = '';
  let emoji = '';
  let message = '';

  if (isPaused && status === 'playing') {
    emoji = '⏸️';
    title = `Tạm dừng — Level ${level}`;
    message = 'Nhấn Tiếp tục để quay lại màn chơi.';
  } else if (status === 'revive') {
    emoji = '💖';
    title = 'Hết thời gian!';
    message = `Bạn còn ${lives} mạng. Sử dụng 1 mạng để hồi sinh và nhận thêm 2 phút (+120 giây) chơi tiếp Level ${level}?`;
  } else if (status === 'won') {
    const isFinalLevel = level >= TOTAL_LEVELS;
    emoji = isFinalLevel ? '👑' : '🏆';
    title = isFinalLevel
      ? `Chúc mừng! Hoàn thành ${TOTAL_LEVELS} Level!`
      : `Hoàn thành Level ${level}!`;
    message = `Xuất sắc! Điểm hiện tại: ${score.toLocaleString('vi-VN')} (còn ${timeLeft}s).`;
  } else if (status === 'lost') {
    emoji = '⏰';
    title = 'Hết mạng & Hết giờ!';
    message = `Bạn đã dừng chân tại Level ${level} với ${score.toLocaleString('vi-VN')} điểm.`;
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-card">
        <div className="modal-emoji" aria-hidden="true">
          {emoji}
        </div>
        <h2 id="modal-title" className="modal-title">
          {title}
        </h2>
        <p className="modal-message">{message}</p>
        <div className="modal-actions">
          {isPaused && status === 'playing' && (
            <button type="button" className="primary-btn" onClick={onResume}>
              ▶ Tiếp tục chơi
            </button>
          )}
          {status === 'revive' && (
            <button type="button" className="primary-btn revive-btn" onClick={onRevive}>
              💖 Hồi sinh (+2 phút)
            </button>
          )}
          {status === 'won' && level < TOTAL_LEVELS && (
            <button type="button" className="primary-btn" onClick={onNextLevel}>
              ➡ Qua Level {level + 1}
            </button>
          )}
          <button type="button" className="secondary-btn" onClick={onRestart}>
            ↻ Chơi lại Level {level}
          </button>
          <button type="button" className="secondary-btn" onClick={onOpenMenu}>
            🏠 Menu chính
          </button>
        </div>
      </div>
    </div>
  );
}
