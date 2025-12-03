import React, { useState, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../context/AuthContext';
import { useJournal } from '../context/JournalContext';
import { 
  Download, Upload, Trash2, Moon, Sun, Bell, 
  User, Lock, Database, Globe, Info
} from 'lucide-react';
import './Settings.css';

const Settings = () => {
  const { t, i18n } = useTranslation();
  const { user, isGuest } = useAuth();
  const { exportToJSON, importFromJSON, entries } = useJournal();
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem('voicejournal_darkmode') === 'true'
  );
  const [notifications, setNotifications] = useState(
    localStorage.getItem('voicejournal_notifications') === 'true'
  );
  const [reminderTime, setReminderTime] = useState(
    localStorage.getItem('voicejournal_reminder_time') || '20:00'
  );
  const [showImportSuccess, setShowImportSuccess] = useState(false);
  const fileInputRef = useRef(null);

  const toggleDarkMode = () => {
    const newValue = !darkMode;
    setDarkMode(newValue);
    localStorage.setItem('voicejournal_darkmode', newValue);
    document.body.classList.toggle('dark-mode', newValue);
  };

  const toggleNotifications = () => {
    const newValue = !notifications;
    setNotifications(newValue);
    localStorage.setItem('voicejournal_notifications', newValue);
    
    if (newValue && 'Notification' in window) {
      Notification.requestPermission();
    }
  };

  const handleReminderChange = (e) => {
    const time = e.target.value;
    setReminderTime(time);
    localStorage.setItem('voicejournal_reminder_time', time);
  };

  const handleExport = () => {
    exportToJSON();
  };

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleImportFile = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const count = await importFromJSON(file);
        setShowImportSuccess(true);
        setTimeout(() => setShowImportSuccess(false), 3000);
        alert(`✅ ${count} entradas importadas exitosamente`);
      } catch (error) {
        alert('❌ Error al importar el archivo. Verifica que sea un JSON válido.');
      }
    }
  };

  const handleClearData = () => {
    if (window.confirm('⚠️ ¿Estás seguro? Esto eliminará TODAS tus entradas. Esta acción no se puede deshacer.')) {
      if (window.confirm('🚨 ÚLTIMA ADVERTENCIA: Se perderán todos tus datos permanentemente. ¿Continuar?')) {
        localStorage.clear();
        window.location.reload();
      }
    }
  };

  const stats = {
    totalEntries: entries.length,
    storageUsed: new Blob([JSON.stringify(entries)]).size,
    languages: [...new Set(entries.map(e => e.language))].length,
    oldestEntry: entries.length > 0 ? new Date(entries[entries.length - 1].createdAt).toLocaleDateString() : 'N/A',
    newestEntry: entries.length > 0 ? new Date(entries[0].createdAt).toLocaleDateString() : 'N/A'
  };

  return (
    <div className="settings">
      <div className="settings-header">
        <h1>⚙️ {t('settings')}</h1>
        <p>Personaliza tu experiencia</p>
      </div>

      <div className="settings-grid">
        {/* Perfil de Usuario */}
        <div className="settings-card">
          <div className="settings-card-header">
            <User size={24} color="#6366f1" />
            <h3>Perfil de Usuario</h3>
          </div>
          <div className="settings-card-content">
            <div className="profile-info">
              <div className="profile-avatar-large">
                <User size={32} />
              </div>
              <div>
                <p className="profile-name">{user?.name}</p>
                <p className="profile-email">{user?.email}</p>
                {isGuest && <span className="guest-badge-large">Modo Invitado</span>}
              </div>
            </div>
            {!isGuest && (
              <div className="profile-stats">
                <div className="stat-item">
                  <span className="stat-label">Miembro desde</span>
                  <span className="stat-value">
                    {new Date(user?.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Apariencia */}
        <div className="settings-card">
          <div className="settings-card-header">
            {darkMode ? <Moon size={24} color="#6366f1" /> : <Sun size={24} color="#6366f1" />}
            <h3>Apariencia</h3>
          </div>
          <div className="settings-card-content">
            <div className="setting-item">
              <div>
                <p className="setting-label">Modo Oscuro</p>
                <p className="setting-description">Cambia entre tema claro y oscuro</p>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={darkMode}
                  onChange={toggleDarkMode}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            <div className="setting-item">
              <div>
                <p className="setting-label">Idioma de Interfaz</p>
                <p className="setting-description">Idioma actual: {i18n.language.toUpperCase()}</p>
              </div>
              <button className="btn-secondary">
                <Globe size={18} />
                Cambiar en el menú
              </button>
            </div>
          </div>
        </div>

        {/* Notificaciones y Recordatorios */}
        <div className="settings-card">
          <div className="settings-card-header">
            <Bell size={24} color="#6366f1" />
            <h3>Recordatorios</h3>
          </div>
          <div className="settings-card-content">
            <div className="setting-item">
              <div>
                <p className="setting-label">Recordatorios Diarios</p>
                <p className="setting-description">Te recordaremos escribir en tu diario</p>
              </div>
              <label className="toggle">
                <input
                  type="checkbox"
                  checked={notifications}
                  onChange={toggleNotifications}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>

            {notifications && (
              <div className="setting-item">
                <div>
                  <p className="setting-label">Hora del Recordatorio</p>
                  <p className="setting-description">¿A qué hora quieres que te recordemos?</p>
                </div>
                <input
                  type="time"
                  value={reminderTime}
                  onChange={handleReminderChange}
                  className="time-input"
                />
              </div>
            )}
          </div>
        </div>

        {/* Datos y Almacenamiento */}
        <div className="settings-card">
          <div className="settings-card-header">
            <Database size={24} color="#6366f1" />
            <h3>Datos y Almacenamiento</h3>
          </div>
          <div className="settings-card-content">
            <div className="storage-stats">
              <div className="stat-row">
                <span>Total de entradas:</span>
                <strong>{stats.totalEntries}</strong>
              </div>
              <div className="stat-row">
                <span>Espacio usado:</span>
                <strong>{(stats.storageUsed / 1024).toFixed(2)} KB</strong>
              </div>
              <div className="stat-row">
                <span>Idiomas usados:</span>
                <strong>{stats.languages}</strong>
              </div>
              <div className="stat-row">
                <span>Primera entrada:</span>
                <strong>{stats.oldestEntry}</strong>
              </div>
              <div className="stat-row">
                <span>Última entrada:</span>
                <strong>{stats.newestEntry}</strong>
              </div>
            </div>

            <div className="action-buttons">
              <button className="btn-action export" onClick={handleExport}>
                <Download size={18} />
                Exportar Datos (JSON)
              </button>
              <button className="btn-action import" onClick={handleImportClick}>
                <Upload size={18} />
                Importar Datos
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImportFile}
                style={{ display: 'none' }}
              />
            </div>

            {showImportSuccess && (
              <div className="success-message">
                ✅ Datos importados exitosamente
              </div>
            )}
          </div>
        </div>

        {/* Zona de Peligro */}
        <div className="settings-card danger">
          <div className="settings-card-header">
            <Trash2 size={24} color="#ef4444" />
            <h3>Zona de Peligro</h3>
          </div>
          <div className="settings-card-content">
            <div className="danger-warning">
              <p>⚠️ Las siguientes acciones son irreversibles</p>
            </div>
            <button className="btn-danger" onClick={handleClearData}>
              <Trash2 size={18} />
              Eliminar Todos los Datos
            </button>
            <p className="danger-description">
              Esto eliminará todas tus entradas, configuraciones y datos permanentemente.
            </p>
          </div>
        </div>

        {/* Información de la App */}
        <div className="settings-card">
          <div className="settings-card-header">
            <Info size={24} color="#6366f1" />
            <h3>Información</h3>
          </div>
          <div className="settings-card-content">
            <div className="app-info">
              <p><strong>VoiceJournal</strong></p>
              <p>Versión 1.0.0</p>
              <p>Tu diario inteligente con voz</p>
              <div className="app-features">
                <span className="feature-badge">🎤 35+ idiomas</span>
                <span className="feature-badge">🧠 Análisis IA</span>
                <span className="feature-badge">😊 Emociones</span>
                <span className="feature-badge">📊 Analytics</span>
              </div>
              <p className="app-credits">
                Desarrollado con ❤️ usando React
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
