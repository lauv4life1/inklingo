import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { SCENARIOS } from '../data/scenarios';
import { ArrowLeft, ListChecks, CheckCircle2, XCircle, ArrowRight, RotateCcw, GripVertical } from 'lucide-react';
import { useState, useCallback } from 'react';

function FillBlankExercise({ exercise, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const handleSelect = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    onAnswer(option === exercise.answer);
  };

  return (
    <div className="exercise-card">
      <div className="exercise-type">Fill in the Blank</div>
      <div className="exercise-question">{exercise.question}</div>
      <div className="exercise-options">
        {exercise.options.map(opt => {
          let cls = 'option-btn';
          if (answered) {
            if (opt === exercise.answer) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
          } else if (opt === selected) cls += ' selected';
          return (
            <button key={opt} className={cls} onClick={() => handleSelect(opt)}>
              {opt}
              {answered && opt === exercise.answer && <CheckCircle2 size={16} />}
              {answered && opt === selected && opt !== exercise.answer && <XCircle size={16} />}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={`exercise-feedback ${selected === exercise.answer ? 'correct' : 'wrong'}`}>
          <div className="feedback-result">
            {selected === exercise.answer ? '✅ Correct!' : '❌ Not quite.'}
          </div>
          <div className="feedback-explanation">{exercise.explanation}</div>
        </div>
      )}
    </div>
  );
}

function ChoiceExercise({ exercise, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);

  const handleSelect = (option) => {
    if (answered) return;
    setSelected(option);
    setAnswered(true);
    onAnswer(option === exercise.answer);
  };

  return (
    <div className="exercise-card">
      <div className="exercise-type">Multiple Choice</div>
      <div className="exercise-question">{exercise.question}</div>
      <div className="exercise-options">
        {exercise.options.map(opt => {
          let cls = 'option-btn';
          if (answered) {
            if (opt === exercise.answer) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
          }
          return (
            <button key={opt} className={cls} onClick={() => handleSelect(opt)}>
              {opt}
              {answered && opt === exercise.answer && <CheckCircle2 size={16} />}
              {answered && opt === selected && opt !== exercise.answer && <XCircle size={16} />}
            </button>
          );
        })}
      </div>
      {answered && (
        <div className={`exercise-feedback ${selected === exercise.answer ? 'correct' : 'wrong'}`}>
          <div className="feedback-result">
            {selected === exercise.answer ? '✅ Correct!' : '❌ Not quite.'}
          </div>
          <div className="feedback-explanation">{exercise.explanation}</div>
        </div>
      )}
    </div>
  );
}

function OrderingExercise({ exercise, onAnswer }) {
  const [items, setItems] = useState(() => shuffleArray([...exercise.items]));
  const [answered, setAnswered] = useState(false);
  const [dragIdx, setDragIdx] = useState(null);

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const handleDragStart = (idx) => setDragIdx(idx);

  const handleDragOver = (e, idx) => {
    e.preventDefault();
    if (dragIdx === null || dragIdx === idx) return;
    const newItems = [...items];
    const [moved] = newItems.splice(dragIdx, 1);
    newItems.splice(idx, 0, moved);
    setItems(newItems);
    setDragIdx(idx);
  };

  const moveItem = (fromIdx, direction) => {
    if (answered) return;
    const toIdx = fromIdx + direction;
    if (toIdx < 0 || toIdx >= items.length) return;
    const newItems = [...items];
    [newItems[fromIdx], newItems[toIdx]] = [newItems[toIdx], newItems[fromIdx]];
    setItems(newItems);
  };

  const handleSubmit = () => {
    setAnswered(true);
    const isCorrect = items.every((item, i) => item.id === exercise.correctOrder[i]);
    onAnswer(isCorrect);
  };

  const handleReset = () => {
    setItems(shuffleArray([...exercise.items]));
    setAnswered(false);
  };

  const isCorrect = answered && items.every((item, i) => item.id === exercise.correctOrder[i]);

  return (
    <div className="exercise-card">
      <div className="exercise-type">Arrange in Order</div>
      <div className="exercise-question">{exercise.question}</div>
      <div className="ordering-items">
        {items.map((item, idx) => (
          <div
            key={item.id}
            className={`ordering-item ${answered ? (item.id === exercise.correctOrder[idx] ? 'correct-pos' : 'wrong-pos') : ''}`}
            draggable={!answered}
            onDragStart={() => handleDragStart(idx)}
            onDragOver={(e) => handleDragOver(e, idx)}
            onDragEnd={() => setDragIdx(null)}
          >
            <div className="ordering-handle">
              {!answered && <GripVertical size={14} />}
              <span className="ordering-num">{idx + 1}</span>
            </div>
            <span className="ordering-text">{item.text}</span>
            {!answered && (
              <div className="ordering-arrows">
                <button className="arrow-btn" onClick={() => moveItem(idx, -1)} disabled={idx === 0}>▲</button>
                <button className="arrow-btn" onClick={() => moveItem(idx, 1)} disabled={idx === items.length - 1}>▼</button>
              </div>
            )}
          </div>
        ))}
      </div>
      {!answered ? (
        <button className="primary-btn" onClick={handleSubmit}>Check Order</button>
      ) : (
        <div className="exercise-feedback correct">
          <div className="feedback-result">
            {isCorrect ? '✅ Perfect order!' : '❌ Not quite right.'}
          </div>
          {!isCorrect && (
            <button className="reset-btn" onClick={handleReset}>
              <RotateCcw size={14} /> Try Again
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export default function Practice() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useGame();
  const [currentIdx, setCurrentIdx] = useState(0);
  const [results, setResults] = useState([]);

  const scenario = SCENARIOS.find(s => s.id === id);
  if (!scenario) return <div className="page">Scenario not found.</div>;

  const exercises = scenario.exercises;
  const currentExercise = exercises[currentIdx];
  const isComplete = currentIdx >= exercises.length;
  const correctCount = results.filter(Boolean).length;
  const isPerfect = correctCount === exercises.length;

  const handleAnswer = (correct) => {
    setResults(prev => [...prev, correct]);
    dispatch({ type: 'COMPLETE_EXERCISE', scenarioId: id, exerciseIndex: currentIdx, isPerfect });
    dispatch({ type: 'ADD_XP', amount: correct ? 15 : 5 });
  };

  const handleNext = () => {
    if (currentIdx < exercises.length) {
      setCurrentIdx(prev => prev + 1);
    }
  };

  const handleFinishAll = () => {
    dispatch({ type: 'COMPLETE_DAILY_TASK', taskId: 'daily_practice' });
    if (isPerfect) {
      dispatch({ type: 'ADD_XP', amount: 20 }); // bonus for perfect
    }
  };

  if (isComplete) {
    handleFinishAll();
    return (
      <div className="page practice-page">
        <div className="practice-complete">
          <div className="complete-icon">{isPerfect ? '🏆' : '🎉'}</div>
          <h1>Exercises Complete!</h1>
          <div className="complete-score">
            <span className="score-big">{correctCount}/{exercises.length}</span>
            <span className="score-label">correct</span>
          </div>
          {isPerfect && <div className="perfect-badge">Perfect Score! +20 bonus XP</div>}
          <div className="complete-xp">+{correctCount * 15 + (exercises.length - correctCount) * 5 + (isPerfect ? 20 : 0)} XP earned</div>
          <div className="complete-actions">
            <button className="primary-btn" onClick={() => navigate('/')}>
              Back to Dashboard
            </button>
            <button className="secondary-btn" onClick={() => { setCurrentIdx(0); setResults([]); }}>
              <RotateCcw size={16} /> Retry
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page practice-page">
      <div className="practice-topbar">
        <button className="back-btn" onClick={() => navigate(`/reading/${id}`)}>
          <ArrowLeft size={18} /> Back
        </button>
        <div className="practice-header-info">
          <span>{scenario.icon} {scenario.title}</span>
          <h1>Exercises</h1>
        </div>
        <div className="practice-progress">
          {currentIdx + 1} / {exercises.length}
        </div>
      </div>

      {/* Progress bar */}
      <div className="practice-progress-bar">
        <div className="practice-progress-fill" style={{ width: `${((currentIdx) / exercises.length) * 100}%` }} />
      </div>

      {/* XP display */}
      <div className="practice-xp-strip">
        <span>+{results.filter(Boolean).length * 15 + (results.length - results.filter(Boolean).length) * 5} XP earned so far</span>
      </div>

      {/* Exercise */}
      {currentExercise.type === 'fill_blank' && (
        <FillBlankExercise exercise={currentExercise} onAnswer={handleAnswer} />
      )}
      {currentExercise.type === 'choice' && (
        <ChoiceExercise exercise={currentExercise} onAnswer={handleAnswer} />
      )}
      {currentExercise.type === 'ordering' && (
        <OrderingExercise exercise={currentExercise} onAnswer={handleAnswer} />
      )}

      {/* Next button */}
      <div className="practice-next-area">
        <button className="primary-btn next-btn" onClick={handleNext}>
          {currentIdx + 1 >= exercises.length ? 'See Results' : 'Next Question'} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
