import React from 'react';

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

export default function StatsBar({
  score,
  combo,
  lives,
  maxLives,
  lifePrice,
  canBuyLife,
  remainingPairs,
  totalPairs,
  timeLeft,
  maxTime,
  hintsLeft,
  timeBoostsLeft,
  swapsLeft,
  swapMode,
  shufflesLeft,
  isPaused,
  status,
  onBuyLife,
  onHint,
  onTimeBoost,
  onToggleSwapMode,
  onShuffle,
  onTogglePause,
  onRestart,
}) {
  const timePercent = maxTime > 0 ? Math.min(100, Math.max(0, (timeLeft / maxTime) * 100)) : 0;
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

        <div className="metric-card lives-card">
          <span className="metric-label">Mạng</span>
          <strong className="metric-value lives-value">
            ❤️ {lives}/{maxLives}
          </strong>
          <button
            type="button"
            className="buy-life-btn"
            onClick={onBuyLife}
            disabled={!canBuyLife || !isPlaying || isPaused}
            title={
              lives >= maxLives
                ? 'Đã đạt số mạng tối đa'
                : `Đổi 1 mạng với giá ${lifePrice.toLocaleString('vi-VN')} điểm`
            }
          >
            +1 ❤️ ({lifePrice.toLocaleString('vi-VN')}đ)
          </button>
        </div>

        <div className="metric-card">
          <span className="metric-label">Cặp</span>
          <strong className="metric-value">
            {remainingPairs}/{totalPairs}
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
          className="action-btn time-btn"
          onClick={onTimeBoost}
          disabled={!isPlaying || isPaused || timeBoostsLeft <= 0}
          title="Cộng thêm 30 giây cho lượt chơi hiện tại"
        >
          ⏱️ +30s ({timeBoostsLeft})
        </button>

        <button
          type="button"
          className={`action-btn swap-btn ${swapMode ? 'active' : ''}`}
          onClick={onToggleSwapMode}
          aria-pressed={swapMode}
          disabled={!isPlaying || isPaused || (swapsLeft <= 0 && !swapMode)}
          title="Chọn 2 ô bất kỳ để hoán đổi vị trí cho nhau"
        >
          🔄 {swapMode ? 'Đang chọn 2 ô...' : `Hoán đổi (${swapsLeft})`}
        </button>

        <button
          type="button"
          className="action-btn shuffle-btn"
          onClick={onShuffle}
          disabled={!isPlaying || isPaused || shufflesLeft <= 0}
          title="Đảo vị trí các hình còn lại"
        >
          🔀 Đảo ({shufflesLeft})
        </button>

        <button
          type="button"
          className="action-btn pause-btn"
          onClick={onTogglePause}
          disabled={!isPlaying}
        >
          {isPaused ? '▶ Tiếp' : '⏸ Dừng'}
        </button>

        <button type="button" className="action-btn restart-btn" onClick={onRestart}>
          ↻ Lại
        </button>
      </div>
    </section>
  );
}
