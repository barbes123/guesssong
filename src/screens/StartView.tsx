import React from 'react';
import { PlayCircle, Music as MusicIcon, ChevronRight, Trophy, Sparkles } from 'lucide-react';
import { getAvailableSets } from '../../data/index_data'; 
import './styles/StartViewRetro.css';
// import './styles/StartView.css';

interface StartViewProps {
  t: any;
  language: string;
  roundSets: { [key: number]: string };
  playersCount: number;
  onNavigate: (page: any, roundId: number | null) => void;
  onInitializeRound: (roundId: number) => void;
  onShowScoreboard: () => void;
  onShowVictory: () => void;
  onSetRoundSetSelection: (roundId: number) => void;
  onStopSong: () => void;
  setPage: (page: any) => void;
}

const StartView: React.FC<StartViewProps> = ({
  t,
  language,
  roundSets,
  playersCount,
  onNavigate,
  onInitializeRound,
  onShowScoreboard,
  onShowVictory,
  onSetRoundSetSelection,
  onStopSong,
  setPage
}) => {

  // Helper function to render a Round Button to keep code clean but full
  const renderRoundButton = (num: number) => {
    const dataId = num === 0 ? 1 : num;

    const availableSets = getAvailableSets(dataId);
    const selectedSetId = roundSets[dataId] || 'default';
    const selectedSet = availableSets.find(s => s.id === selectedSetId);
    
    const hasMultipleSets = availableSets.length > 1;
    const isWarmup = num === 0;

    return (
      <div className="start-view__round-item">
        <button 
          onClick={() => {
            if (num === 4 && playersCount > 1) {
              onStopSong();
              setPage('r4_select');
              return;
            }
            onNavigate('round', num);
          }} 
          className={`start-view__round-button${isWarmup ? ' start-view__round-button--warmup' : ''}`}
        >
          {isWarmup ? (
            <Sparkles size={44} className="start-view__round-icon start-view__round-icon--warmup" />
          ) : (
            <MusicIcon size={44} className="start-view__round-icon" />
          )}

          <div className="start-view__round-title">
            {isWarmup ? "ROUND 0" : `${t.round} ${num}`}
          </div>

          <div className={`start-view__round-label${isWarmup ? ' start-view__round-label--warmup' : ''}`}>
            {num === 0 ? 'WARM UP' : 
             num === 4 ? 'SPRINT' : 
             num === 3 ? 'DUEL' : 
             num === 2 ? 'MELODY' : 'SONGS'}
          </div>
        </button>
        
        {/* Dataset Selector Logic */}
        {isWarmup ? (
           <div className="start-view__dataset-label start-view__dataset-label--practice">
              Practice Mode
           </div>
        ) : hasMultipleSets ? (
          <button
            onClick={() => onSetRoundSetSelection(num)}
            className="start-view__dataset-label start-view__dataset-label--selectable"
          >
            <span>{selectedSet?.name[language as 'en'|'ru'] || 'Default'}</span>
            <ChevronRight size={16} className="start-view__dataset-chevron" />
          </button>
        ) : (
          <div className="start-view__dataset-label start-view__dataset-label--static">
            {selectedSet?.name[language as 'en'|'ru'] || 'Default'}
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="start-view">
      <div className="start-view__content">
        <h1 className="start-view__title">{t.title}</h1>
        
        {/* BIG BUTTON: Starts from Round 1 */}
        <button 
          onClick={() => {
            onInitializeRound(1);
            onNavigate('round', 1);
          }}
          className="start-view__start-order"
        >
          <PlayCircle size={36} className="start-view__start-order-icon" /> {t.startOrder}
        </button>

        {/* CUSTOM GRID LAYOUT */}
        <div className="start-view__grid">
          
          {/* LINE 1: Round 0, Round 1, Round 2 */}
          {renderRoundButton(0)}
          {renderRoundButton(1)}
          {renderRoundButton(2)}

          {/* LINE 2: ScoreBoard, Round 3, Round 4 */}
          <div className="start-view__round-item">
            <button 
              onClick={onShowScoreboard} 
              className="start-view__scoreboard-button"
            >
              <Trophy size={44} className="start-view__scoreboard-icon" />
              <div className="start-view__scoreboard-title">{t.scorePanel}</div>
            </button>
            {/* Spacer to align with buttons above */}
            <div className="start-view__scoreboard-spacer">spacer</div>
          </div>
          
          {renderRoundButton(3)}
          {renderRoundButton(4)}

        </div>

        <button onClick={onShowVictory} className="start-view__end-game">{t.endGame}</button>
      </div>
    </div>
  );
};

export default StartView;
