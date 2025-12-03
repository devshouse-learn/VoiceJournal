import React from 'react';
import { useTranslation } from 'react-i18next';
import { useJournal } from '../context/JournalContext';
import { TrendingUp, Heart, Calendar, Tag } from 'lucide-react';
import './Analytics.css';

const Analytics = () => {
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

  const getEmotionStats = () => {
    const emotions = entries.map(e => e.emotion);
    const emotionCounts = emotions.reduce((acc, e) => {
      acc[e] = (acc[e] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(emotionCounts)
      .map(([emotion, count]) => ({
        emotion,
        count,
        percentage: ((count / entries.length) * 100).toFixed(1)
      }))
      .sort((a, b) => b.count - a.count);
  };

  const getTopicStats = () => {
    const topics = entries.map(e => e.topic);
    const topicCounts = topics.reduce((acc, t) => {
      acc[t] = (acc[t] || 0) + 1;
      return acc;
    }, {});

    return Object.entries(topicCounts)
      .map(([topic, count]) => ({
        topic,
        count,
        percentage: ((count / entries.length) * 100).toFixed(1)
      }))
      .sort((a, b) => b.count - a.count);
  };

  const getActivityByDay = () => {
    const days = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const dayCounts = {};
    
    entries.forEach(entry => {
      const day = new Date(entry.createdAt).getDay();
      dayCounts[day] = (dayCounts[day] || 0) + 1;
    });

    return days.map((day, index) => ({
      day,
      count: dayCounts[index] || 0
    }));
  };

  const emotionStats = getEmotionStats();
  const topicStats = getTopicStats();
  const activityByDay = getActivityByDay();
  const maxActivity = Math.max(...activityByDay.map(d => d.count), 1);

  return (
    <div className="analytics">
      <div className="analytics-header">
        <h1>📊 {t('analytics')}</h1>
        <p>Análisis de tus emociones y patrones</p>
      </div>

      {entries.length === 0 ? (
        <div className="no-data">
          <p>📈 No hay suficientes datos para mostrar análisis</p>
          <p>Comienza a crear entradas en tu diario para ver tus estadísticas</p>
        </div>
      ) : (
        <>
          <div className="analytics-grid">
            <div className="analytics-card">
              <div className="card-header">
                <Heart size={24} color="#ec4899" />
                <h3>Emociones</h3>
              </div>
              <div className="emotion-bars">
                {emotionStats.map(stat => (
                  <div key={stat.emotion} className="emotion-bar-item">
                    <div className="emotion-info">
                      <span className="emotion-emoji">{getEmotionEmoji(stat.emotion)}</span>
                      <span className="emotion-name">{t(stat.emotion)}</span>
                      <span className="emotion-count">{stat.count}</span>
                    </div>
                    <div className="progress-bar">
                      <div 
                        className="progress-fill"
                        style={{ width: `${stat.percentage}%` }}
                      />
                    </div>
                    <span className="emotion-percentage">{stat.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="analytics-card">
              <div className="card-header">
                <Tag size={24} color="#8b5cf6" />
                <h3>Temas</h3>
              </div>
              <div className="topic-chart">
                {topicStats.map(stat => (
                  <div key={stat.topic} className="topic-item">
                    <div className="topic-label">
                      <span className="topic-name">{t(stat.topic)}</span>
                      <span className="topic-count">{stat.count}</span>
                    </div>
                    <div className="topic-bar">
                      <div 
                        className="topic-fill"
                        style={{ width: `${stat.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="analytics-card full-width">
            <div className="card-header">
              <Calendar size={24} color="#3b82f6" />
              <h3>Actividad por día</h3>
            </div>
            <div className="activity-chart">
              {activityByDay.map(day => (
                <div key={day.day} className="activity-bar">
                  <div 
                    className="activity-fill"
                    style={{ height: `${(day.count / maxActivity) * 100}%` }}
                  >
                    <span className="activity-count">{day.count}</span>
                  </div>
                  <span className="activity-label">{day.day.substring(0, 3)}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="insights-card">
            <h3>💡 Insights</h3>
            <ul>
              <li>
                <strong>Estado emocional predominante:</strong> {getEmotionEmoji(emotionStats[0]?.emotion)} {t(emotionStats[0]?.emotion)}
              </li>
              <li>
                <strong>Tema más frecuente:</strong> {t(topicStats[0]?.topic)}
              </li>
              <li>
                <strong>Total de entradas:</strong> {entries.length}
              </li>
              <li>
                <strong>Día más activo:</strong> {activityByDay.sort((a, b) => b.count - a.count)[0]?.day}
              </li>
            </ul>
          </div>
        </>
      )}
    </div>
  );
};

export default Analytics;
