import { useGame } from '../context/GameContext';
import { SCENARIOS } from '../data/scenarios';
import { BookOpen, Trash2, Search, Filter, Volume2 } from 'lucide-react';
import { useState } from 'react';

export default function Vocab() {
  const { state, dispatch } = useGame();
  const [searchTerm, setSearchTerm] = useState('');
  const [filterScenario, setFilterScenario] = useState('all');
  const [flippedCards, setFlippedCards] = useState({});

  const scenarioNames = Object.fromEntries(SCENARIOS.map(s => [s.id, { title: s.title, icon: s.icon }]));

  const filteredVocab = state.vocabList.filter(v => {
    const matchSearch = v.word.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        v.definition.includes(searchTerm);
    const matchFilter = filterScenario === 'all' || v.scenarioId === filterScenario;
    return matchSearch && matchFilter;
  });

  const toggleFlip = (idx) => {
    setFlippedCards(prev => ({ ...prev, [idx]: !prev[idx] }));
  };

  const handleRemove = (idx) => {
    dispatch({ type: 'REMOVE_VOCAB', index: idx });
  };

  const playSound = (word) => {
    if ('speechSynthesis' in window) {
      const utter = new SpeechSynthesisUtterance(word);
      utter.lang = 'en-US';
      utter.rate = 0.8;
      speechSynthesis.speak(utter);
    }
  };

  const uniqueScenarios = [...new Set(state.vocabList.map(v => v.scenarioId))];

  return (
    <div className="page vocab-page">
      <div className="vocab-header">
        <div className="vocab-header-left">
          <BookOpen size={24} />
          <div>
            <h1>Vocabulary Notebook</h1>
            <p className="vocab-count">{state.vocabList.length} words collected</p>
          </div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="vocab-controls">
        <div className="vocab-search">
          <Search size={16} />
          <input
            type="text"
            placeholder="Search words or definitions..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="vocab-filter">
          <Filter size={16} />
          <select value={filterScenario} onChange={(e) => setFilterScenario(e.target.value)}>
            <option value="all">All Scenarios</option>
            {uniqueScenarios.map(sId => (
              <option key={sId} value={sId}>
                {scenarioNames[sId]?.icon} {scenarioNames[sId]?.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Vocab cards */}
      {filteredVocab.length === 0 ? (
        <div className="vocab-empty">
          <div className="empty-icon">📖</div>
          <h2>No vocabulary yet</h2>
          <p>Start reading scenarios and save words to build your vocabulary!</p>
        </div>
      ) : (
        <div className="vocab-grid">
          {filteredVocab.map((vocab, idx) => {
            const isFlipped = flippedCards[idx];
            const scenarioInfo = scenarioNames[vocab.scenarioId];
            return (
              <div
                key={`${vocab.word}-${vocab.scenarioId}`}
                className={`vocab-card ${isFlipped ? 'flipped' : ''}`}
                onClick={() => toggleFlip(idx)}
              >
                <div className="vocab-card-inner">
                  <div className="vocab-card-front">
                    <div className="vcf-top">
                      <span className="vcf-scenario">{scenarioInfo?.icon}</span>
                      <button
                        className="vcf-sound"
                        onClick={(e) => { e.stopPropagation(); playSound(vocab.word); }}
                        title="Play pronunciation"
                      >
                        <Volume2 size={14} />
                      </button>
                    </div>
                    <div className="vcf-word">{vocab.word}</div>
                    <div className="vcf-phonetic">{vocab.phonetic}</div>
                    <div className="vcf-tap">tap to flip</div>
                  </div>
                  <div className="vocab-card-back">
                    <div className="vcb-def">{vocab.definition}</div>
                    <div className="vcb-example">"{vocab.example}"</div>
                    <button
                      className="vcb-remove"
                      onClick={(e) => { e.stopPropagation(); handleRemove(idx); }}
                      title="Remove word"
                    >
                      <Trash2 size={14} /> Remove
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
