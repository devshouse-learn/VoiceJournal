import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useJournal } from '../context/JournalContext';
import { Filter, Search, Trash2, Calendar, Heart, SlidersHorizontal } from 'lucide-react';
import './JournalList.css';

const JournalList = () => {
  const { t } = useTranslation();
  const { filteredEntries, selectedTopic, setSelectedTopic, deleteEntry } = useJournal();
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedEntry, setExpandedEntry] = useState(null);
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  const [emotionFilter, setEmotionFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  const topics = ['all', 'work', 'personal', 'health', 'relationships', 'dreams', 'goals', 'gratitude', 'other'];
  const emotions = ['all', 'happy', 'sad', 'anxious', 'calm', 'excited', 'angry', 'confused', 'grateful', 'neutral'];

  const getEmotionEmoji = (emotion) => {
    const emojis = {
      happy: '😊',
      sad: '😢',
      anxious: '😰',
      calm: '😌',
      excited: '🤩',
      angry: '😠',
      confused: '😕',
      grateful: '🙏',
      neutral: '😐'
    };
    return emojis[emotion] || '😐';
  };

  const getTopicColor = (topic) => {
    const colors = {
      work: '#3b82f6',
      personal: '#8b5cf6',
      health: '#10b981',
      relationships: '#ec4899',
      dreams: '#6366f1',
      goals: '#f59e0b',
      gratitude: '#14b8a6',
      other: '#6b7280'
    };
    return colors[topic] || colors.other;
  };

  const handleDelete = (id) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta entrada?')) {
      deleteEntry(id);
    }
  };

  let filteredBySearch = filteredEntries.filter(entry =>
    entry.text.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Filtro por emoción
  if (emotionFilter !== 'all') {
    filteredBySearch = filteredBySearch.filter(entry => entry.emotion === emotionFilter);
  }

  // Filtro por fecha
  if (dateFilter !== 'all') {
    const now = new Date();
    filteredBySearch = filteredBySearch.filter(entry => {
      const entryDate = new Date(entry.createdAt);
      switch(dateFilter) {
        case 'today':
          return entryDate.toDateString() === now.toDateString();
        case 'week':
          const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
          return entryDate >= weekAgo;
        case 'month':
          const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
          return entryDate >= monthAgo;
        default:
          return true;
      }
    });
  }

  // Ordenamiento
  if (sortOrder === 'oldest') {
    filteredBySearch = [...filteredBySearch].reverse();
  } else if (sortOrder === 'longest') {
    filteredBySearch = [...filteredBySearch].sort((a, b) => b.text.length - a.text.length);
  }

  return (
    <div className="journal-list">
      <div className="journal-header">
        <h1>📖 {t('journal')}</h1>
        <p>{filteredBySearch.length} {t('entries')}</p>
      </div>

      <div className="journal-controls">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder={t('search')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <button 
          className="advanced-filters-toggle"
          onClick={() => setShowAdvancedFilters(!showAdvancedFilters)}
        >
          <SlidersHorizontal size={18} />
          Filtros Avanzados
        </button>

        {showAdvancedFilters && (
          <div className="advanced-filters">
            <div className="filter-group">
              <label>
                <Heart size={16} />
                Emoción:
              </label>
              <select value={emotionFilter} onChange={(e) => setEmotionFilter(e.target.value)}>
                {emotions.map(emotion => (
                  <option key={emotion} value={emotion}>
                    {emotion === 'all' ? 'Todas' : t(emotion)}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <label>
                <Calendar size={16} />
                Fecha:
              </label>
              <select value={dateFilter} onChange={(e) => setDateFilter(e.target.value)}>
                <option value="all">Todas</option>
                <option value="today">Hoy</option>
                <option value="week">Última semana</option>
                <option value="month">Último mes</option>
              </select>
            </div>

            <div className="filter-group">
              <label>Ordenar:</label>
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)}>
                <option value="newest">Más recientes</option>
                <option value="oldest">Más antiguos</option>
                <option value="longest">Más largos</option>
              </select>
            </div>
          </div>
        )}

        <div className="topic-filters">
          <Filter size={18} />
          <div className="topic-buttons">
            {topics.map(topic => (
              <button
                key={topic}
                className={`topic-filter ${selectedTopic === topic ? 'active' : ''}`}
                onClick={() => setSelectedTopic(topic)}
                style={selectedTopic === topic ? {
                  background: topic === 'all' ? '#6366f1' : getTopicColor(topic),
                  color: 'white'
                } : {}}
              >
                {topic === 'all' ? t('allTopics') : t(topic)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="entries-container">
        {filteredBySearch.length === 0 ? (
          <div className="no-entries-found">
            <p>🔍 No se encontraron entradas</p>
          </div>
        ) : (
          <div className="entries-grid">
            {filteredBySearch.map(entry => (
              <div key={entry.id} className="entry-card">
                <div className="entry-card-header">
                  <div className="entry-metadata">
                    <span className="entry-emotion-large">
                      {getEmotionEmoji(entry.emotion)}
                    </span>
                    <div>
                      <span 
                        className="entry-topic-badge"
                        style={{ 
                          background: getTopicColor(entry.topic) + '20',
                          color: getTopicColor(entry.topic)
                        }}
                      >
                        {t(entry.topic)}
                      </span>
                      <p className="entry-date-full">
                        {new Date(entry.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <div className="entry-actions">
                    <button 
                      className="btn-icon"
                      onClick={() => handleDelete(entry.id)}
                      title={t('delete')}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>

                <div className="entry-body">
                  <p className={expandedEntry === entry.id ? 'expanded' : ''}>
                    {entry.text}
                  </p>
                  {entry.text.length > 200 && (
                    <button
                      className="expand-btn"
                      onClick={() => setExpandedEntry(
                        expandedEntry === entry.id ? null : entry.id
                      )}
                    >
                      {expandedEntry === entry.id ? 'Ver menos' : 'Ver más'}
                    </button>
                  )}
                </div>

                <div className="entry-footer">
                  <span className="emotion-label">
                    {t('emotion')}: <strong>{t(entry.emotion)}</strong>
                  </span>
                  {entry.language && (
                    <span className="language-label">
                      🌍 {entry.language}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JournalList;
