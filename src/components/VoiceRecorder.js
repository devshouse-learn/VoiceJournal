import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useJournal } from '../context/JournalContext';
import { Mic, Square, Globe } from 'lucide-react';
import './VoiceRecorder.css';

const VoiceRecorder = ({ onEntryCreated }) => {
  const { t, i18n } = useTranslation();
  const { addEntry, analyzeEmotion, categorizeTopic } = useJournal();
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingLang, setRecordingLang] = useState(i18n.language);
  const recognitionRef = useRef(null);

  const speechLanguages = [
    { code: 'es-ES', name: 'Español', flag: '🇪🇸' },
    { code: 'en-US', name: 'English', flag: '🇺🇸' },
    { code: 'fr-FR', name: 'Français', flag: '🇫🇷' },
    { code: 'de-DE', name: 'Deutsch', flag: '🇩🇪' },
    { code: 'pt-BR', name: 'Português', flag: '🇧🇷' },
    { code: 'it-IT', name: 'Italiano', flag: '🇮🇹' },
    { code: 'ja-JP', name: '日本語', flag: '🇯🇵' },
    { code: 'zh-CN', name: '中文', flag: '🇨🇳' },
    { code: 'ko-KR', name: '한국어', flag: '🇰🇷' },
    { code: 'ar-SA', name: 'العربية', flag: '🇸🇦' },
    { code: 'ru-RU', name: 'Русский', flag: '🇷🇺' },
    { code: 'hi-IN', name: 'हिन्दी', flag: '🇮🇳' },
    { code: 'nl-NL', name: 'Nederlands', flag: '🇳🇱' },
    { code: 'pl-PL', name: 'Polski', flag: '🇵🇱' },
    { code: 'tr-TR', name: 'Türkçe', flag: '🇹🇷' },
    { code: 'sv-SE', name: 'Svenska', flag: '🇸🇪' },
    { code: 'da-DK', name: 'Dansk', flag: '🇩🇰' },
    { code: 'no-NO', name: 'Norsk', flag: '🇳🇴' },
    { code: 'fi-FI', name: 'Suomi', flag: '🇫🇮' },
    { code: 'cs-CZ', name: 'Čeština', flag: '🇨🇿' },
    { code: 'el-GR', name: 'Ελληνικά', flag: '🇬🇷' },
    { code: 'he-IL', name: 'עברית', flag: '🇮🇱' },
    { code: 'th-TH', name: 'ไทย', flag: '🇹🇭' },
    { code: 'vi-VN', name: 'Tiếng Việt', flag: '🇻🇳' },
    { code: 'id-ID', name: 'Bahasa Indonesia', flag: '🇮🇩' },
    { code: 'uk-UA', name: 'Українська', flag: '🇺🇦' },
    { code: 'ro-RO', name: 'Română', flag: '🇷🇴' },
    { code: 'hu-HU', name: 'Magyar', flag: '🇭🇺' },
    { code: 'ca-ES', name: 'Català', flag: '🇪🇸' },
    { code: 'sk-SK', name: 'Slovenčina', flag: '🇸🇰' },
    { code: 'bg-BG', name: 'Български', flag: '🇧🇬' },
    { code: 'hr-HR', name: 'Hrvatski', flag: '🇭🇷' },
    { code: 'sr-RS', name: 'Српски', flag: '🇷🇸' },
    { code: 'bn-IN', name: 'বাংলা', flag: '🇧🇩' }
  ];

  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = recordingLang;

      recognitionRef.current.onresult = (event) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const transcriptPiece = event.results[i][0].transcript;
          if (event.results[i].isFinal) {
            finalTranscript += transcriptPiece + ' ';
          } else {
            interimTranscript += transcriptPiece;
          }
        }

        setTranscript(prev => prev + finalTranscript);
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        if (event.error === 'no-speech') {
          // Continuar escuchando
        } else {
          setIsRecording(false);
        }
      };

      recognitionRef.current.onend = () => {
        if (isRecording) {
          recognitionRef.current.start();
        }
      };
    }

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [recordingLang]);

  const startRecording = () => {
    if (recognitionRef.current) {
      setTranscript('');
      setIsRecording(true);
      recognitionRef.current.lang = recordingLang;
      recognitionRef.current.start();
    } else {
      alert('Tu navegador no soporta reconocimiento de voz. Por favor usa Chrome, Edge o Safari.');
    }
  };

  const stopRecording = () => {
    if (recognitionRef.current) {
      setIsRecording(false);
      recognitionRef.current.stop();
      processEntry();
    }
  };

  const processEntry = async () => {
    if (!transcript.trim()) return;

    setIsProcessing(true);

    // Simular procesamiento
    await new Promise(resolve => setTimeout(resolve, 1000));

    const emotion = analyzeEmotion(transcript);
    const topic = categorizeTopic(transcript);

    const entry = addEntry({
      text: transcript,
      emotion,
      topic,
      language: recordingLang
    });

    setIsProcessing(false);
    setTranscript('');
    
    if (onEntryCreated) {
      onEntryCreated(entry);
    }
  };

  const getCurrentLanguage = () => {
    const lang = speechLanguages.find(l => l.code === recordingLang);
    return lang || speechLanguages[0];
  };

  return (
    <div className="voice-recorder">
      <div className="recorder-header">
        <div className="language-selector-compact">
          <Globe size={18} />
          <select 
            value={recordingLang} 
            onChange={(e) => setRecordingLang(e.target.value)}
            disabled={isRecording}
          >
            {speechLanguages.map(lang => (
              <option key={lang.code} value={lang.code}>
                {lang.flag} {lang.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="recorder-main">
        <div className={`recording-indicator ${isRecording ? 'active' : ''}`}>
          <div className="pulse-ring"></div>
          <button
            className={`record-button ${isRecording ? 'recording' : ''}`}
            onClick={isRecording ? stopRecording : startRecording}
            disabled={isProcessing}
          >
            {isRecording ? <Square size={32} /> : <Mic size={32} />}
          </button>
        </div>

        <p className="recorder-status">
          {isProcessing 
            ? t('processing') 
            : isRecording 
              ? t('stopRecording') 
              : t('startRecording')
          }
        </p>
      </div>

      {(transcript || isProcessing) && (
        <div className="transcript-preview">
          <h4>{isProcessing ? t('analyzing') : t('transcribing')}</h4>
          <div className="transcript-text">
            {transcript || <span className="loading">...</span>}
          </div>
        </div>
      )}
    </div>
  );
};

export default VoiceRecorder;
