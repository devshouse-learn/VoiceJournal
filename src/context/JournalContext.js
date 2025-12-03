import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from './AuthContext';

const JournalContext = createContext();

export const useJournal = () => {
  const context = useContext(JournalContext);
  if (!context) {
    throw new Error('useJournal debe usarse dentro de JournalProvider');
  }
  return context;
};

export const JournalProvider = ({ children }) => {
  const { user, isGuest } = useAuth();
  const [entries, setEntries] = useState([]);
  const [filteredEntries, setFilteredEntries] = useState([]);
  const [selectedTopic, setSelectedTopic] = useState('all');

  useEffect(() => {
    if (user) {
      loadEntries();
    }
  }, [user]);

  useEffect(() => {
    filterEntries();
  }, [entries, selectedTopic]);

  const loadEntries = () => {
    const storageKey = isGuest ? 'voicejournal_entries_guest' : `voicejournal_entries_${user?.id}`;
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setEntries(JSON.parse(saved));
    }
  };

  const saveEntries = (newEntries) => {
    const storageKey = isGuest ? 'voicejournal_entries_guest' : `voicejournal_entries_${user?.id}`;
    localStorage.setItem(storageKey, JSON.stringify(newEntries));
  };

  const addEntry = (entry) => {
    const newEntry = {
      id: Date.now(),
      ...entry,
      createdAt: new Date().toISOString(),
      userId: user?.id
    };
    
    const updatedEntries = [newEntry, ...entries];
    setEntries(updatedEntries);
    saveEntries(updatedEntries);
    return newEntry;
  };

  const updateEntry = (id, updates) => {
    const updatedEntries = entries.map(entry =>
      entry.id === id ? { ...entry, ...updates, updatedAt: new Date().toISOString() } : entry
    );
    setEntries(updatedEntries);
    saveEntries(updatedEntries);
  };

  const deleteEntry = (id) => {
    const updatedEntries = entries.filter(entry => entry.id !== id);
    setEntries(updatedEntries);
    saveEntries(updatedEntries);
  };

  const filterEntries = () => {
    if (selectedTopic === 'all') {
      setFilteredEntries(entries);
    } else {
      setFilteredEntries(entries.filter(entry => entry.topic === selectedTopic));
    }
  };

  const analyzeEmotion = (text) => {
    // Análisis simple de emociones basado en palabras clave
    const emotionKeywords = {
      happy: ['feliz', 'alegre', 'contento', 'genial', 'excelente', 'happy', 'great', 'wonderful', 'amazing', 'fantastic'],
      sad: ['triste', 'deprimido', 'mal', 'terrible', 'sad', 'depressed', 'down', 'unhappy', 'miserable'],
      anxious: ['ansioso', 'nervioso', 'preocupado', 'estresado', 'anxious', 'worried', 'nervous', 'stressed', 'tense'],
      calm: ['calmado', 'tranquilo', 'relajado', 'paz', 'calm', 'peaceful', 'relaxed', 'serene', 'tranquil'],
      excited: ['emocionado', 'entusiasmado', 'ansioso por', 'excited', 'thrilled', 'enthusiastic', 'eager'],
      angry: ['enojado', 'molesto', 'furioso', 'irritado', 'angry', 'mad', 'furious', 'annoyed', 'frustrated'],
      confused: ['confundido', 'perdido', 'inseguro', 'confused', 'lost', 'uncertain', 'puzzled'],
      grateful: ['agradecido', 'grateful', 'thankful', 'blessed', 'appreciative']
    };

    const textLower = text.toLowerCase();
    const emotionScores = {};

    for (const [emotion, keywords] of Object.entries(emotionKeywords)) {
      emotionScores[emotion] = keywords.filter(keyword => textLower.includes(keyword)).length;
    }

    const maxEmotion = Object.entries(emotionScores).reduce((a, b) => 
      emotionScores[a[0]] > emotionScores[b[0]] ? a : b
    );

    return maxEmotion[1] > 0 ? maxEmotion[0] : 'neutral';
  };

  const categorizeTopic = (text) => {
    // Categorización automática basada en palabras clave
    const topicKeywords = {
      work: ['trabajo', 'oficina', 'proyecto', 'reunión', 'jefe', 'trabajo', 'work', 'office', 'project', 'meeting', 'boss', 'career', 'job'],
      health: ['salud', 'ejercicio', 'gym', 'doctor', 'enfermo', 'health', 'exercise', 'workout', 'doctor', 'sick', 'fitness'],
      relationships: ['familia', 'amigo', 'pareja', 'amor', 'relación', 'family', 'friend', 'partner', 'love', 'relationship'],
      dreams: ['sueño', 'soñé', 'pesadilla', 'dream', 'dreamed', 'nightmare'],
      goals: ['meta', 'objetivo', 'plan', 'futuro', 'quiero', 'goal', 'objective', 'plan', 'future', 'want to'],
      gratitude: ['agradecido', 'gracias', 'grateful', 'thankful', 'blessed', 'appreciate']
    };

    const textLower = text.toLowerCase();
    
    for (const [topic, keywords] of Object.entries(topicKeywords)) {
      if (keywords.some(keyword => textLower.includes(keyword))) {
        return topic;
      }
    }

    return 'personal';
  };

  const exportToJSON = () => {
    const dataStr = JSON.stringify(entries, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,' + encodeURIComponent(dataStr);
    const exportFileDefaultName = `voicejournal_backup_${new Date().toISOString().split('T')[0]}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const importFromJSON = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const importedEntries = JSON.parse(e.target.result);
          setEntries(importedEntries);
          saveEntries(importedEntries);
          resolve(importedEntries.length);
        } catch (error) {
          reject(error);
        }
      };
      reader.onerror = reject;
      reader.readAsText(file);
    });
  };

  const getStatistics = () => {
    const totalEntries = entries.length;
    const emotions = entries.map(e => e.emotion);
    const topics = entries.map(e => e.topic);
    
    const emotionCounts = emotions.reduce((acc, e) => {
      acc[e] = (acc[e] || 0) + 1;
      return acc;
    }, {});
    
    const topicCounts = topics.reduce((acc, t) => {
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    }, {});

    const today = new Date().toDateString();
    const thisWeek = entries.filter(e => {
      const entryDate = new Date(e.createdAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return entryDate >= weekAgo;
    }).length;

    const thisMonth = entries.filter(e => {
      const entryDate = new Date(e.createdAt);
      const monthAgo = new Date();
      monthAgo.setMonth(monthAgo.getMonth() - 1);
      return entryDate >= monthAgo;
    }).length;

    return {
      totalEntries,
      emotionCounts,
      topicCounts,
      thisWeek,
      thisMonth
    };
  };

  const value = {
    entries,
    filteredEntries,
    selectedTopic,
    setSelectedTopic,
    addEntry,
    updateEntry,
    deleteEntry,
    analyzeEmotion,
    categorizeTopic,
    exportToJSON,
    importFromJSON,
    getStatistics
  };

  return <JournalContext.Provider value={value}>{children}</JournalContext.Provider>;
};
