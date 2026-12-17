import React from 'react';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function StatsBar({
  score,
  combo,
  remainingPairs,
  totalPairs,
  timeLeft,
  maxTime,
  hintsLeft,
  shufflesLeft,
  isPaused,
  status,
  onHint,
  onShuffle,
  onTogglePause,
  onRestart,
}) {
  const timePercent = maxTime > 0 ? Math.max(0, (timeLeft / maxTime) * 100) : 0;
  const isLowTime = timeLeft <= 20;
  const isPlaying = status === 'playing';

  return (
    <section className="stats-bar" aria-label="Thông số trò chơi">
      <div className="stats-metrics">
        <div className="metric-card">
          <span className="metric-label">Điểm</span>
          <strong className="metric-value">{score.toLocaleString('vi-VN')}</strong>
          {combo > 1 && <span className="combo-pill">Combo ×{combo}</span>}
        </div>

        <div className="metric-card">
          <span className="metric-label">Cặp còn lại</span>
          <strong className="metric-value">
            {remainingPairs} / {totalPairs}
          </strong>
        </div>

        <div className={`metric-card timer-card ${isLowTime ? 'low-time' : ''}`}>
          <div className="timer-top">
            <span className="metric-label">Thời gian</span>
            <strong className="metric-value">{formatTime(timeLeft)}</strong>
          </div>
          <div className="timer-track">
            <div className="timer-fill" style={{ width: `${timePercent}%` }} />
          </div>
        </div>
      </div>

      <div className="stats-actions">
        <button
          type="button"
          className="action-btn hint-btn"
          onClick={onHint}
          disabled={!isPlaying || isPaused || hintsLeft <= 0}
          title="Tìm một cặp hợp lệ"
        >
          💡 Gợi ý ({hintsLeft})
        </button>

        <button
          type="button"
          className="action-btn shuffle-btn"
          onClick={onShuffle}
          disabled={!isPlaying || isPaused || shufflesLeft <= 0}
          title="Đảo vị trí các hình còn lại"
        >
          🔀 Đảo bảng ({shufflesLeft})
        </button>

        <button
          type="button"
          className="action-btn pause-btn"
          onClick={onTogglePause}
          disabled={!isPlaying}
        >
          {isPaused ? '▶ Tiếp tục' : '⏸ Tạm dừng'}
        </button>

        <button type="button" className="action-btn restart-btn" onClick={onRestart}>
          ↻ Chơi lại
        </button>
      </div>
    </section>
  );
}
