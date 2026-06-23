import { useParams, useNavigate } from 'react-router-dom';
import { useGame } from '../context/GameContext';
import { SCENARIOS } from '../data/scenarios';
import { ArrowLeft, BookOpen, ListChecks, Volume2, Bookmark, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useMemo } from 'react';

export default function Reading() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { state, dispatch } = useGame();
  const [activeWord, setActiveWord] = useState(null);
  const [showVocabList, setShowVocabList] = useState(false);
  const [readComplete, setReadComplete] = useState(false);

  const scenario = SCENARIOS.find(s => s.id === id);
  if (!scenario) return <div className="page">Scenario not found.</div>;

  const knownWords = state.readingWords[id] || [];

  // Build passage with clickable vocabulary highlights
  const passageHtml = useMemo(() => {
    const text = scenario.passage;
    const vocabWords = scenario.vocabulary.map(v => v.word.toLowerCase());

    // Split passage into paragraphs and then into words
    const paragraphs = text.split('\n\n');
    return paragraphs.map((para, pIdx) => {
      const words = para.split(/(\s+|(?=[.,!?;:'"“”])|(?<=[.,!?;:'"“”]))/g);
      return (
        <p key={pIdx} className="reading-para">
          {words.map((word, wIdx) => {
            const clean = word.toLowerCase().replace(/[^a-z''-]/g, '');
            const vocabIdx = vocabWords.indexOf(clean);
            if (vocabIdx !== -1) {
              const isActive = activeWord === vocabIdx;
              const isKnown = knownWords.includes(vocabIdx);
              return (
                <span
                  key={wIdx}
                  className={`vocab-word ${isActive ? 'active' : ''} ${isKnown ? 'known' : ''}`}
                  onClick={() => setActiveWord(isActive ? null : vocabIdx)}
                >
                  {word}
                </span>
              );
            }
            return <span key={wIdx}>{word}</span>;
          })}
        </p>
      );
    });
  }, [scenario, activeWord, knownWords]);

  const handleMarkKnown = (vocabIdx) => {
    dispatch({ type: 'TOGGLE_WORD_KNOWN', scenarioId: id, wordIndex: vocabIdx });
  };

  const handleAddToVocab = (vocab) => {
    dispatch({
      type: 'ADD_VOCAB',
      word: { ...vocab, scenarioId: id },
    });
    dispatch({ type: 'COMPLETE_DAILY_TASK', taskId: 'daily_vocab' });
  };

  const isVocabSaved = (word) => state.vocabList.some(v => v.word === word && v.scenarioId === id);

  const handleFinishReading = () => {
    dispatch({ type: 'COMPLETE_READ', scenarioId: id });
    dispatch({ type: 'ADD_XP', amount: 30 });
    dispatch({ type: 'COMPLETE_DAILY_TASK', taskId: 'daily_read' });
    setReadComplete(true);
  };

  const xpEarned = state.completedScenarios.includes(id) || readComplete;

  return (
    <div className="page reading-page">
      {/* Top bar */}
      <div className="reading-topbar">
        <button className="back-btn" onClick={() => navigate('/')}>
          <ArrowLeft size={18} /> Back
        </button>
        <div className="reading-header-info">
          <span className="reading-scenario-icon">{scenario.icon}</span>
          <div>
            <h1 className="reading-title">{scenario.title}</h1>
            <span className="reading-cn">{scenario.titleCn}</span>
          </div>
        </div>
        <div className="reading-difficulty">
          {'★'.repeat(scenario.difficulty)}{'☆'.repeat(3 - scenario.difficulty)}
        </div>
      </div>

      {/* Instruction */}
      <div className="reading-instruction">
        <BookOpen size={16} />
        <span>Click on <span className="highlight-text">highlighted words</span> to see definitions. Mark them as known or save to your vocab list.</span>
      </div>

      {/* Passage */}
      <div className="passage-container">
        <div className="passage-content">
          {passageHtml}
        </div>

        {/* Word popup */}
        {activeWord !== null && (
          <div className="word-popup" key={activeWord}>
            <div className="word-popup-header">
              <div>
                <div className="popup-word">{scenario.vocabulary[activeWord].word}</div>
                <div className="popup-phonetic">{scenario.vocabulary[activeWord].phonetic}</div>
              </div>
              <div className="popup-actions">
                <button
                  className={`popup-btn known-btn ${knownWords.includes(activeWord) ? 'active' : ''}`}
                  onClick={() => handleMarkKnown(activeWord)}
                  title="Mark as known"
                >
                  <Bookmark size={16} />
                </button>
              </div>
            </div>
            <div className="popup-def">{scenario.vocabulary[activeWord].definition}</div>
            <div className="popup-example">
              <em>"{scenario.vocabulary[activeWord].example}"</em>
            </div>
            <button
              className={`save-vocab-btn ${isVocabSaved(scenario.vocabulary[activeWord].word) ? 'saved' : ''}`}
              onClick={() => handleAddToVocab(scenario.vocabulary[activeWord])}
              disabled={isVocabSaved(scenario.vocabulary[activeWord].word)}
            >
              {isVocabSaved(scenario.vocabulary[activeWord].word) ? '✓ Saved to Vocab' : '+ Save to Vocabulary'}
            </button>
          </div>
        )}
      </div>

      {/* Vocabulary List Toggle */}
      <button className="vocab-toggle-btn" onClick={() => setShowVocabList(!showVocabList)}>
        <ListChecks size={16} />
        <span>Key Vocabulary ({scenario.vocabulary.length} words)</span>
        {showVocabList ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>

      {showVocabList && (
        <div className="vocab-list-panel">
          {scenario.vocabulary.map((vocab, idx) => (
            <div key={idx} className="vocab-list-item">
              <div className="vocab-list-word">
                <span className="vlw-word">{vocab.word}</span>
                <span className="vlw-phonetic">{vocab.phonetic}</span>
              </div>
              <div className="vlw-def">{vocab.definition}</div>
              <div className="vlw-example">"{vocab.example}"</div>
              <div className="vocab-list-actions">
                <button
                  className={`vlw-known ${knownWords.includes(idx) ? 'active' : ''}`}
                  onClick={() => handleMarkKnown(idx)}
                >
                  {knownWords.includes(idx) ? 'Known ✓' : 'Mark Known'}
                </button>
                <button
                  className={`vlw-save ${isVocabSaved(vocab.word) ? 'saved' : ''}`}
                  onClick={() => handleAddToVocab(vocab)}
                  disabled={isVocabSaved(vocab.word)}
                >
                  {isVocabSaved(vocab.word) ? 'Saved' : '+ Save'}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Action bar */}
      <div className="reading-actions">
        {!xpEarned ? (
          <button className="primary-btn finish-reading-btn" onClick={handleFinishReading}>
            <BookOpen size={18} /> I've Finished Reading (+30 XP)
          </button>
        ) : (
          <div className="reading-complete-msg">
            <span>✅ Reading complete! +30 XP</span>
          </div>
        )}
        <button
          className="secondary-btn go-practice-btn"
          onClick={() => navigate(`/practice/${id}`)}
        >
          <ListChecks size={18} /> Go to Exercises
        </button>
      </div>
    </div>
  );
}
