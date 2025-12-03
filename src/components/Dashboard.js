import React from 'react';
import { useTranslation } from 'react-i18next';
import { useJournal } from '../context/JournalContext';
import VoiceRecorder from './VoiceRecorder';
import { Calendar, Heart, Tag, TrendingUp } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  const { t } = useTranslation();
  const { entries } = useJournal();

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

  const getStats = () => {
    const totalEntries = entries.length;
    const emotions = entries.map(e => e.emotion);
    const topics = entries.map(e => e.topic);
    
    const emotionCounts = emotions.reduce((acc, e) => {
      acc[e] = (acc[e] || 0) + 1;
      return acc;
    }, {});
    
    const topEmotion = Object.keys(emotionCounts).sort((a,b) => 
      emotionCounts[b] - emotionCounts[a]
    )[0] || 'neutral';

    const topicCounts = topics.reduce((acc, t) => {
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    }, {});
    
    const topTopic = Object.keys(topicCounts).sort((a,b) => 
      topicCounts[b] - topicCounts[a]
    )[0] || 'personal';

    const thisWeek = entries.filter(e => {
      const entryDate = new Date(e.createdAt);
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return entryDate >= weekAgo;
    }).length;

    return { totalEntries, topEmotion, topTopic, thisWeek };
  };

  const stats = getStats();

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h1>{t('welcome')} 👋</h1>
        <p>{t('welcomeMessage')}</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#dbeafe' }}>
            <Calendar size={24} color="#3b82f6" />
          </div>
          <div className="stat-content">
            <h3>{stats.totalEntries}</h3>
            <p>{t('entries')}</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#fce7f3' }}>
            <Heart size={24} color="#ec4899" />
          </div>
          <div className="stat-content">
            <h3>{getEmotionEmoji(stats.topEmotion)} {t(stats.topEmotion)}</h3>
            <p>{t('emotion')} principal</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#f3e8ff' }}>
            <Tag size={24} color="#8b5cf6" />
          </div>
          <div className="stat-content">
            <h3>{t(stats.topTopic)}</h3>
            <p>{t('topic')} frecuente</p>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon" style={{ background: '#dcfce7' }}>
            <TrendingUp size={24} color="#10b981" />
          </div>
          <div className="stat-content">
            <h3>{stats.thisWeek}</h3>
            <p>Esta semana</p>
          </div>
        </div>
      </div>

      <div className="recorder-section">
        <VoiceRecorder />
      </div>

      <div className="recent-entries">
        <h2>Entradas Recientes</h2>
        {entries.length === 0 ? (
          <div className="no-entries">
            <p>🎙️ {t('noEntries')}</p>
          </div>
        ) : (
          <div className="entries-list">
            {entries.slice(0, 3).map(entry => (
              <div key={entry.id} className="entry-card-mini">
                <div className="entry-header-mini">
                  <div className="entry-meta">
                    <span className="entry-emotion">{getEmotionEmoji(entry.emotion)}</span>
                    <span 
                      className="entry-topic"
                      style={{ background: getTopicColor(entry.topic) + '20', 
                              color: getTopicColor(entry.topic) }}
                    >
                      {t(entry.topic)}
                    </span>
                  </div>
                  <span className="entry-date">
                    {new Date(entry.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="entry-preview">
                  {entry.text.substring(0, 100)}
                  {entry.text.length > 100 && '...'}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
