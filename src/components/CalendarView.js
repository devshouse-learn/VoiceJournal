import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useJournal } from '../context/JournalContext';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon } from 'lucide-react';
import './CalendarView.css';

const CalendarView = () => {
  const { t } = useTranslation();
  const { entries } = useJournal();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);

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

  const getDaysInMonth = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    return { daysInMonth, startingDayOfWeek, year, month };
  };

  const getEntriesForDate = (date) => {
    return entries.filter(entry => {
      const entryDate = new Date(entry.createdAt);
      return entryDate.toDateString() === date.toDateString();
    });
  };

  const previousMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1));
  };

  const { daysInMonth, startingDayOfWeek, year, month } = getDaysInMonth(currentDate);
  const monthNames = [
    'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
  ];
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  const calendarDays = [];
  for (let i = 0; i < startingDayOfWeek; i++) {
    calendarDays.push(null);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    calendarDays.push(day);
  }

  const selectedDateEntries = selectedDate ? getEntriesForDate(selectedDate) : [];

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <h1>📅 {t('calendar') || 'Calendario'}</h1>
        <p>Visualiza tus entradas por fecha</p>
      </div>

      <div className="calendar-container">
        <div className="calendar-navigation">
          <button onClick={previousMonth} className="nav-button">
            <ChevronLeft size={24} />
          </button>
          <h2 className="current-month">
            {monthNames[month]} {year}
          </h2>
          <button onClick={nextMonth} className="nav-button">
            <ChevronRight size={24} />
          </button>
        </div>

        <div className="calendar-grid">
          {dayNames.map(day => (
            <div key={day} className="calendar-day-name">
              {day}
            </div>
          ))}

          {calendarDays.map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="calendar-day empty"></div>;
            }

            const date = new Date(year, month, day);
            const dayEntries = getEntriesForDate(date);
            const isToday = date.toDateString() === new Date().toDateString();
            const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString();
            const hasEntries = dayEntries.length > 0;

            return (
              <div
                key={day}
                className={`calendar-day ${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''} ${hasEntries ? 'has-entries' : ''}`}
                onClick={() => setSelectedDate(date)}
              >
                <span className="day-number">{day}</span>
                {hasEntries && (
                  <div className="day-indicators">
                    {dayEntries.slice(0, 3).map((entry, i) => (
                      <span key={i} className="entry-dot" title={entry.emotion}>
                        {getEmotionEmoji(entry.emotion)}
                      </span>
                    ))}
                    {dayEntries.length > 3 && (
                      <span className="more-indicator">+{dayEntries.length - 3}</span>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {selectedDate && (
        <div className="date-details">
          <div className="details-header">
            <h3>
              <CalendarIcon size={20} />
              {selectedDate.toLocaleDateString('es-ES', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
              })}
            </h3>
            <button onClick={() => setSelectedDate(null)} className="close-details">
              ✕
            </button>
          </div>

          {selectedDateEntries.length === 0 ? (
            <div className="no-entries-day">
              <p>📝 No hay entradas para este día</p>
            </div>
          ) : (
            <div className="entries-for-day">
              <p className="entries-count">
                {selectedDateEntries.length} {selectedDateEntries.length === 1 ? 'entrada' : 'entradas'}
              </p>
              {selectedDateEntries.map(entry => (
                <div key={entry.id} className="day-entry-card">
                  <div className="entry-header">
                    <span className="entry-emotion-large">
                      {getEmotionEmoji(entry.emotion)}
                    </span>
                    <div className="entry-info">
                      <span className="entry-time">
                        {new Date(entry.createdAt).toLocaleTimeString('es-ES', { 
                          hour: '2-digit', 
                          minute: '2-digit' 
                        })}
                      </span>
                      <span className="entry-topic-badge">
                        {t(entry.topic)}
                      </span>
                    </div>
                  </div>
                  <p className="entry-text">
                    {entry.text.substring(0, 150)}
                    {entry.text.length > 150 && '...'}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CalendarView;
