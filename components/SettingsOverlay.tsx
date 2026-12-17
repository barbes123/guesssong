
// import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { Music, VolumeX, Maximize, Minimize, Languages, Home, Play, RotateCcw, Wifi, WifiOff, Plug, Unplug, MonitorPlay, MonitorPause, Sparkles, Trophy } from 'lucide-react';
import { Language } from '../types';
import './styles/SettingsOverlay.css';
import './styles/SettingsOverlayReto.css';

interface SettingsOverlayProps {
  language: Language;
  onLanguageToggle: () => void;
  isMusicEnabled: boolean;
  onMusicToggle: () => void;
  isFullscreen: boolean;
  onFullscreenToggle: () => void;
  isScreensaverActive: boolean;
  onToggleScreensaver: () => void;
  isScoreboardActive: boolean;
  onToggleScoreboard: () => void;
  onGoHome: () => void;
  onGoStart: () => void;
  onReset: () => void;
  volume: number;
  onVolumeChange?: (volume: number) => void;
  t: any;
  isLocked?: boolean;
  isBuzzerConnected: boolean;
  isPadsConnected: boolean;
  isGameStarted: boolean;
  isAIModuleOpen: boolean;
  isAIModuleEnabled: boolean;
  onToggleAIModule: () => void;
}

const SettingsOverlay: React.FC<SettingsOverlayProps> = ({
  language,
  onLanguageToggle,
  isMusicEnabled,
  onMusicToggle,
  isFullscreen,
  onFullscreenToggle,
  isScreensaverActive,
  onToggleScreensaver,
  isScoreboardActive,
  onToggleScoreboard,
  onGoHome,
  onGoStart,
  onReset,
  volume,
  // onVolumeChange = () => {},
  onVolumeChange = (_v: number) => { },
  t,
  isLocked = false,
  isBuzzerConnected,
  isPadsConnected,
  isGameStarted,
  isAIModuleOpen,
  isAIModuleEnabled,
  onToggleAIModule
}) => {
  const grayDisconnectedIndicators = isGameStarted && !isBuzzerConnected && !isPadsConnected;

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val4vol = parseFloat(e.target.value);
    onVolumeChange(val4vol);
  };

  return (
    <div className="retro-show settings-overlay">
      <div className="settings-overlay__bar">

        {/* --- BUZZER CONNECTION STATUS --- */}

        <div className="settings-overlay__status-grid">
          <div className={`settings-overlay__status ${grayDisconnectedIndicators
            ? 'settings-overlay__status--muted'
            : isBuzzerConnected
              ? 'settings-overlay__status--connected'
              : (isPadsConnected ? 'settings-overlay__status--muted' : 'settings-overlay__status--disconnected')
            }`}>
            {isBuzzerConnected ? <Wifi size={16} /> : <WifiOff size={16} />}
            <span className="settings-overlay__status-label">
              Phones
            </span>
          </div>

          <div className={`settings-overlay__status ${grayDisconnectedIndicators
            ? 'settings-overlay__status--muted'
            : isPadsConnected
              ? 'settings-overlay__status--connected'
              : (isBuzzerConnected ? 'settings-overlay__status--muted' : 'settings-overlay__status--disconnected')
            }`}>
            {isPadsConnected ? <Plug size={16} /> : <Unplug size={16} />}
            <span className="settings-overlay__status-label">
              Pads
            </span>
          </div>
        </div>

        <div className="settings-overlay__divider" />


        {/* Volume Control */}
        <div className="settings-overlay__volume">
          <VolumeX size={18} className="settings-overlay__volume-icon" />
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={volume}
            onChange={handleVolumeChange}
            aria-label="Volume"
            className="settings-overlay__slider"
            style={{
              background: `linear-gradient(to right, rgb(99, 102, 241) 0%, rgb(99, 102, 241) ${volume * 100}%, rgb(55, 65, 81) ${volume * 100}%, rgb(55, 65, 81) 100%)`
            }}
          />
          <span className="settings-overlay__volume-value">
            {Math.round(volume * 100)}%
          </span>
        </div>
        <div className="settings-overlay__divider" />
        <button
          onClick={onGoHome}
          disabled={isLocked}
          aria-label={t.mainMenu}
          className={`settings-overlay__button settings-overlay__button--nav${isLocked ? ' is-locked' : ''}`}
          title={isLocked ? t.waitingTurn : t.mainMenu}
        >
          <Home size={24} />
        </button>
        <button
          onClick={onGoStart}
          disabled={isLocked}
          aria-label={t.startPage}
          className={`settings-overlay__button settings-overlay__button--nav${isLocked ? ' is-locked' : ''}`}
          title={isLocked ? t.waitingTurn : t.startPage}
        >
          <Play size={24} />
        </button>
        <button
          onClick={onReset}
          disabled={isLocked}
          className={`settings-overlay__button settings-overlay__button--reset${isLocked ? ' is-locked' : ''}`}
          title={isLocked ? t.waitingTurn : t.reset}
        >
          <RotateCcw size={24} />
        </button>
        <div className="settings-overlay__divider" />
        <button
          onClick={onLanguageToggle}
          className="settings-overlay__button settings-overlay__button--language"
        >
          <Languages size={22} />
          <span className="settings-overlay__language-label">{language === 'en' ? 'RU' : 'EN'}</span>
        </button>
        <button
          onClick={onMusicToggle}
          aria-label={isMusicEnabled ? 'Mute music' : 'Enable music'}
          aria-pressed={isMusicEnabled}
          title={isMusicEnabled ? 'Mute music' : 'Enable music'}
          className={`settings-overlay__button settings-overlay__button--music${isMusicEnabled ? ' is-active' : ' is-inactive'}`}
        >
          {isMusicEnabled ? <Music size={24} /> : <VolumeX size={24} />}
        </button>
        <button
          type="button"
          onClick={onToggleAIModule}
          disabled={!isAIModuleEnabled}
          aria-label="AI module"
          aria-pressed={isAIModuleOpen}
          title={isAIModuleEnabled ? 'AI module' : 'AI module unavailable'}
          className={`settings-overlay__button settings-overlay__button--ai${!isAIModuleEnabled
            ? ' is-disabled'
            : isAIModuleOpen ? ' is-active' : ''
            }`}
        >
          <Sparkles size={24} />
        </button>
        <button
          type="button"
          onClick={onToggleScreensaver}
          aria-label={isScreensaverActive ? t.stopScreensaver : t.startScreensaver}
          aria-pressed={isScreensaverActive}
          className={`settings-overlay__button settings-overlay__button--toggle${isScreensaverActive ? ' is-active' : ''}`}
        >
          {isScreensaverActive ? <MonitorPause size={24} /> : <MonitorPlay size={24} />}
          <span className="settings-overlay__tooltip">
            {isScreensaverActive ? t.stopScreensaver : t.startScreensaver}
          </span>
        </button>
        <button
          type="button"
          onClick={onToggleScoreboard}
          aria-label={isScoreboardActive ? (t.close || 'Hide Scoreboard') : (t.scorePanel || 'Scoreboard')}
          aria-pressed={isScoreboardActive}
          className={`settings-overlay__button settings-overlay__button--toggle${isScoreboardActive ? ' is-active' : ''}`}
        >
          <Trophy size={24} />
          <span className="settings-overlay__tooltip">
            {isScoreboardActive ? (t.close || 'Hide Scoreboard') : (t.scorePanel || 'Scoreboard')}
          </span>
        </button>
        <button
          onClick={onFullscreenToggle}
          aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          title={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
          className="settings-overlay__button settings-overlay__button--fullscreen"
        >
          {isFullscreen ? <Minimize size={24} /> : <Maximize size={24} />}
        </button>
      </div>
    </div>
  );
};

export default SettingsOverlay;
