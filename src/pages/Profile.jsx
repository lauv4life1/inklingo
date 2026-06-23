import { useGame } from '../context/GameContext';
import { getLevelInfo, LEVELS, BADGES, SCENARIOS } from '../data/scenarios';
import { User, Flame, Star, BookOpen, Award, RotateCcw, TrendingUp } from 'lucide-react';
import { useState } from 'react';

export default function Profile() {
  const { state, dispatch } = useGame();
  const { currentLevel, nextLevel, progress } = getLevelInfo(state.totalXp);
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const stats = [
    { label: 'Total XP', value: state.totalXp, icon: <Star size={16} />, color: '#fbbf24' },
    { label: 'Current Streak', value: `${state.streak} days`, icon: <Flame size={16} />, color: '#f97316' },
    { label: 'Scenarios Read', value: state.completedScenarios.length, icon: <BookOpen size={16} />, color: '#60a5fa' },
    { label: 'Words Collected', value: state.vocabList.length, icon: <TrendingUp size={16} />, color: '#34d399' },
    { label: 'Perfect Quizzes', value: state.perfectQuizzes, icon: <Award size={16} />, color: '#a78bfa' },
  ];

  const handleReset = () => {
    dispatch({ type: 'RESET' });
    setShowResetConfirm(false);
    window.location.reload();
  };

  return (
    <div className="page profile-page">
      {/* Profile header */}
      <div className="profile-header">
        <div className="profile-avatar-large">{currentLevel.icon}</div>
        <div className="profile-info">
          <h1 className="profile-name">Learner</h1>
          <div className="profile-level">
            {currentLevel.title} <span className="profile-level-num">Lv.{currentLevel.level}</span>
          </div>
        </div>
      </div>

      {/* Level progress */}
      <div className="profile-level-card">
        <div className="plc-header">
          <span>Level Progress</span>
          {nextLevel && <span className="plc-next">Next: {nextLevel.title}</span>}
        </div>
        <div className="plc-bar">
          <div className="plc-bar-fill" style={{ width: `${progress}%` }} />
        </div>
        <div className="plc-xp">
          {state.totalXp} / {nextLevel ? nextLevel.xpRequired : state.totalXp} XP
        </div>
      </div>

      {/* Stats grid */}
      <div className="stats-grid">
        {stats.map(stat => (
          <div key={stat.label} className="stat-card" style={{ borderColor: stat.color }}>
            <div className="stat-icon" style={{ color: stat.color }}>{stat.icon}</div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </div>

      {/* Badges */}
      <div className="section-card">
        <div className="section-header">
          <Award size={18} />
          <h2>Achievements ({state.earnedBadges.length}/{BADGES.length})</h2>
        </div>
        <div className="badges-grid">
          {BADGES.map(badge => {
            const earned = state.earnedBadges.includes(badge.id);
            return (
              <div key={badge.id} className={`profile-badge ${earned ? 'earned' : 'locked'}`}>
                <span className="pb-icon">{badge.icon}</span>
                <span className="pb-name">{badge.name}</span>
                <span className="pb-desc">{badge.desc}</span>
                {!earned && <div className="pb-lock">🔒</div>}
              </div>
            );
          })}
        </div>
      </div>

      {/* Level History */}
      <div className="section-card">
        <div className="section-header">
          <TrendingUp size={18} />
          <h2>Level Path</h2>
        </div>
        <div className="level-path">
          {LEVELS.map((lvl, idx) => {
            const reached = state.totalXp >= lvl.xpRequired;
            const isCurrent = currentLevel.level === lvl.level;
            return (
              <div key={lvl.level} className={`level-step ${reached ? 'reached' : ''} ${isCurrent ? 'current' : ''}`}>
                <div className="ls-dot">{lvl.icon}</div>
                <div className="ls-info">
                  <span className="ls-title">{lvl.title}</span>
                  <span className="ls-xp">{lvl.xpRequired} XP</span>
                </div>
                {idx < LEVELS.length - 1 && <div className={`ls-line ${reached ? 'reached' : ''}`} />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Reset */}
      <div className="reset-section">
        {!showResetConfirm ? (
          <button className="reset-btn-small" onClick={() => setShowResetConfirm(true)}>
            <RotateCcw size={14} /> Reset All Progress
          </button>
        ) : (
          <div className="reset-confirm">
            <p>Are you sure? This will erase all your progress.</p>
            <div className="reset-confirm-btns">
              <button className="danger-btn" onClick={handleReset}>Yes, Reset</button>
              <button className="secondary-btn" onClick={() => setShowResetConfirm(false)}>Cancel</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
