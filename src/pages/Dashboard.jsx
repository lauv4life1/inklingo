import { useGame } from '../context/GameContext';
import { SCENARIOS, DAILY_TASKS, getLevelInfo, BADGES } from '../data/scenarios';
import { BookOpen, Flame, Star, CheckCircle2, Lock, Zap, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';

export default function Dashboard() {
  const { state, dispatch } = useGame();
  const navigate = useNavigate();
  const { currentLevel, nextLevel, progress } = getLevelInfo(state.totalXp);
  const [showBadgeAnim, setShowBadgeAnim] = useState(null);

  useEffect(() => {
    dispatch({ type: 'COMPLETE_DAILY_TASK', taskId: 'daily_streak' });
    dispatch({ type: 'ADD_XP', amount: 0 }); // trigger save
  }, []);

  const dailyProgress = DAILY_TASKS.filter(t => state.dailyTasksDone.includes(t.id)).length;
  const totalDailyXp = DAILY_TASKS.filter(t => state.dailyTasksDone.includes(t.id)).reduce((s, t) => s + t.xp, 0);

  const newBadges = BADGES.filter(b =>
    state.earnedBadges.includes(b.id)
  ).slice(-3);

  const isScenarioCompleted = (id) => state.completedScenarios.includes(id);

  return (
    <div className="page dashboard">
      {/* Header greeting */}
      <div className="dash-header">
        <div className="dash-greeting">
          <h1>Welcome back! <span className="wave">👋</span></h1>
          <p className="dash-subtitle">Ready to level up your English today?</p>
        </div>
        <div className="streak-badge">
          <Flame size={20} className="streak-icon" />
          <span className="streak-count">{state.streak}</span>
          <span className="streak-label">day streak</span>
        </div>
      </div>

      {/* XP Level Bar */}
      <div className="level-card">
        <div className="level-left">
          <div className="level-avatar">{currentLevel.icon}</div>
          <div>
            <div className="level-title">{currentLevel.title}</div>
            <div className="level-xp">{state.totalXp} XP total</div>
          </div>
        </div>
        <div className="level-right">
          {nextLevel ? (
            <>
              <div className="level-next">→ {nextLevel.title} ({nextLevel.xpRequired} XP)</div>
              <div className="xp-bar">
                <div className="xp-bar-fill" style={{ width: `${progress}%` }} />
              </div>
            </>
          ) : (
            <div className="level-max">Max Level! 🏆</div>
          )}
        </div>
      </div>

      {/* Daily Tasks */}
      <div className="section-card">
        <div className="section-header">
          <Zap size={18} />
          <h2>Daily Quests</h2>
          <span className="quest-count">{dailyProgress}/{DAILY_TASKS.length}</span>
        </div>
        <div className="daily-tasks-grid">
          {DAILY_TASKS.map(task => {
            const done = state.dailyTasksDone.includes(task.id);
            return (
              <div key={task.id} className={`daily-task ${done ? 'done' : ''}`}>
                <span className="task-icon">{task.icon}</span>
                <div className="task-info">
                  <span className="task-name">{task.name}</span>
                  <span className="task-xp">+{task.xp} XP</span>
                </div>
                {done && <CheckCircle2 size={18} className="task-check" />}
              </div>
            );
          })}
        </div>
        <div className="daily-xp-bar">
          <div className="daily-xp-fill" style={{ width: `${(totalDailyXp / DAILY_TASKS.reduce((s,t)=>s+t.xp,0)) * 100}%` }} />
        </div>
      </div>

      {/* Recent Badges */}
      {newBadges.length > 0 && (
        <div className="section-card">
          <div className="section-header">
            <Star size={18} />
            <h2>Recent Achievements</h2>
          </div>
          <div className="badges-row">
            {newBadges.map(badge => (
              <div key={badge.id} className="badge-item">
                <span className="badge-icon">{badge.icon}</span>
                <span className="badge-name">{badge.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Scenarios */}
      <div className="section-card">
        <div className="section-header">
          <BookOpen size={18} />
          <h2>Reading Scenarios</h2>
        </div>
        <div className="scenarios-grid">
          {SCENARIOS.map(scenario => {
            const completed = isScenarioCompleted(scenario.id);
            const exerciseDone = (state.completedExercises[scenario.id] || []).length;
            const totalExercises = scenario.exercises.length;
            return (
              <button
                key={scenario.id}
                className={`scenario-card difficulty-${scenario.difficulty} ${completed ? 'completed' : ''}`}
                onClick={() => navigate(`/reading/${scenario.id}`)}
              >
                <div className="scenario-top">
                  <span className="scenario-icon">{scenario.icon}</span>
                  {completed && <CheckCircle2 size={16} className="scenario-check" />}
                </div>
                <div className="scenario-title">{scenario.title}</div>
                <div className="scenario-cn">{scenario.titleCn}</div>
                <div className="scenario-meta">
                  <span className="difficulty-stars">
                    {'★'.repeat(scenario.difficulty)}{'☆'.repeat(3 - scenario.difficulty)}
                  </span>
                  <span className="scenario-progress">{exerciseDone}/{totalExercises}</span>
                </div>
                <div className="scenario-desc">{scenario.description}</div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
