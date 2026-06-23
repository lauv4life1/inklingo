import { createContext, useContext, useReducer, useEffect } from 'react';
import { BADGES, DAILY_TASKS, getTodayStr, checkStreak } from '../data/scenarios';

const GameContext = createContext(null);

const STORAGE_KEY = 'inklingo_game_state';

const initialState = {
  xp: 0,
  totalXp: 0,
  streak: 0,
  lastActiveDate: null,
  totalReads: 0,
  perfectQuizzes: 0,
  completedScenarios: [],   // scenario ids
  completedExercises: {},   // { [scenarioId]: [exerciseIndex, ...] }
  dailyTasksDone: [],       // task ids done today
  dailyTasksDate: null,     // date when daily tasks were last reset
  vocabList: [],            // [{ word, definition, phonetic, example, scenarioId, addedDate }]
  earnedBadges: [],         // badge ids
  readingWords: {},         // { [scenarioId]: Set of word indices marked as known }
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return { ...initialState, ...parsed };
    }
  } catch (e) {
    console.error('Failed to load game state:', e);
  }
  return initialState;
}

function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.error('Failed to save game state:', e);
  }
}

function gameReducer(state, action) {
  switch (action.type) {
    case 'INIT': {
      const loaded = loadState();
      // Reset daily tasks if new day
      if (loaded.dailyTasksDate !== getTodayStr()) {
        loaded.dailyTasksDone = [];
        loaded.dailyTasksDate = getTodayStr();
      }
      // Update streak
      const streak = checkStreak(loaded.lastActiveDate);
      if (streak === 0 && loaded.lastActiveDate && loaded.lastActiveDate !== getTodayStr()) {
        loaded.streak = 0;
      }
      return loaded;
    }

    case 'ADD_XP': {
      const newState = {
        ...state,
        xp: state.xp + action.amount,
        totalXp: state.totalXp + action.amount,
      };
      return newState;
    }

    case 'COMPLETE_READ': {
      if (state.completedScenarios.includes(action.scenarioId)) return state;
      const newState = {
        ...state,
        completedScenarios: [...state.completedScenarios, action.scenarioId],
        totalReads: state.totalReads + 1,
        lastActiveDate: getTodayStr(),
      };
      // Update streak
      if (!state.lastActiveDate || state.lastActiveDate !== getTodayStr()) {
        const streak = checkStreak(state.lastActiveDate);
        newState.streak = streak === 0 ? 1 : streak + 1;
      }
      return newState;
    }

    case 'COMPLETE_EXERCISE': {
      const { scenarioId, exerciseIndex, isPerfect } = action;
      const existing = state.completedExercises[scenarioId] || [];
      if (existing.includes(exerciseIndex)) return state;
      const newState = {
        ...state,
        completedExercises: {
          ...state.completedExercises,
          [scenarioId]: [...existing, exerciseIndex],
        },
        perfectQuizzes: isPerfect ? state.perfectQuizzes + 1 : state.perfectQuizzes,
      };
      return newState;
    }

    case 'COMPLETE_DAILY_TASK': {
      if (state.dailyTasksDone.includes(action.taskId)) return state;
      return {
        ...state,
        dailyTasksDone: [...state.dailyTasksDone, action.taskId],
      };
    }

    case 'ADD_VOCAB': {
      const exists = state.vocabList.find(v => v.word === action.word.word && v.scenarioId === action.word.scenarioId);
      if (exists) return state;
      return {
        ...state,
        vocabList: [...state.vocabList, { ...action.word, addedDate: getTodayStr() }],
      };
    }

    case 'REMOVE_VOCAB': {
      return {
        ...state,
        vocabList: state.vocabList.filter((_, i) => i !== action.index),
      };
    }

    case 'TOGGLE_WORD_KNOWN': {
      const { scenarioId, wordIndex } = action;
      const current = state.readingWords[scenarioId] || [];
      const isKnown = current.includes(wordIndex);
      return {
        ...state,
        readingWords: {
          ...state.readingWords,
          [scenarioId]: isKnown
            ? current.filter(i => i !== wordIndex)
            : [...current, wordIndex],
        },
      };
    }

    case 'CHECK_BADGES': {
      const stats = {
        totalReads: state.totalReads,
        streak: state.streak,
        totalVocab: state.vocabList.length,
        perfectQuizzes: state.perfectQuizzes,
        totalXp: state.totalXp,
      };
      const newBadges = BADGES
        .filter(b => !state.earnedBadges.includes(b.id) && b.condition(stats))
        .map(b => b.id);
      if (newBadges.length === 0) return state;
      return {
        ...state,
        earnedBadges: [...state.earnedBadges, ...newBadges],
      };
    }

    case 'RESET':
      return { ...initialState };

    default:
      return state;
  }
}

export function GameProvider({ children }) {
  const [state, dispatch] = useReducer(gameReducer, initialState, loadState);

  // Auto-check badges and save on state change
  useEffect(() => {
    saveState(state);
    dispatch({ type: 'CHECK_BADGES' });
  }, [state.xp, state.totalReads, state.streak, state.vocabList.length, state.perfectQuizzes, state.totalXp]);

  // Initialize on mount
  useEffect(() => {
    dispatch({ type: 'INIT' });
  }, []);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error('useGame must be used within GameProvider');
  return ctx;
}
