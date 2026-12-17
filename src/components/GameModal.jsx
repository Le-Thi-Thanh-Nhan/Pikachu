import React from 'react';

export default function GameModal({
  status,
  isPaused,
  score,
  timeLeft,
  onResume,
  onRestart,
}) {
  if (status === 'playing' && !isPaused) return null;

  let title = '';
  let emoji = '';
  let message = '';

  if (isPaused && status === 'playing') {
    emoji = '⏸️';
    title = 'Trò chơi đang tạm dừng';
    message = 'Nhấn Tiếp tục để quay lại màn chơi.';
  } else if (status === 'won') {
    emoji = '🏆';
    title = 'Chiến thắng!';
    message = `Bạn đã nối hết tất cả các cặp hình! Điểm tổng: ${score.toLocaleString('vi-VN')} (còn ${timeLeft}s).`;
  } else if (status === 'lost') {
    emoji = '⏰';
    title = 'Hết thời gian!';
    message = `Bạn đã đạt ${score.toLocaleString('vi-VN')} điểm. Thử lại nhé!`;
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
          {isPaused && status === 'playing' ? (
            <button type="button" className="primary-btn" onClick={onResume}>
              ▶ Tiếp tục chơi
            </button>
          ) : null}
          <button type="button" className="secondary-btn" onClick={onRestart}>
            ↻ Chơi ván mới
          </button>
        </div>
      </div>
    </div>
  );
}
